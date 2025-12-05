import { useEffect, useState } from 'react';
import { Avatar } from './components/Avatar';
import { ActionButton } from './components/ActionButton';
import { ActionHistory } from './components/ActionHistory';
import { AvatarEditor } from './components/AvatarEditor';
import { api } from './api/client';
import type { User, ActionType, ActionHistory as ActionHistoryType, Avatar as AvatarType, FaceFeatures, FaceFeatureOptions } from './types';
import './App.css';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [avatar, setAvatar] = useState<AvatarType | null>(null);
  const [actionTypes, setActionTypes] = useState<ActionType[]>([]);
  const [history, setHistory] = useState<ActionHistoryType[]>([]);
  const [faceOptions, setFaceOptions] = useState<FaceFeatureOptions | null>(null);
  const [loading, setLoading] = useState(true);
  const [recording, setRecording] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [userData, avatarData, actionTypesData, historyData, faceOptionsData] = await Promise.all([
        api.getMe(),
        api.getAvatar(),
        api.getActionTypes(),
        api.getActionHistory(),
        api.getFaceOptions(),
      ]);
      setUser(userData);
      setAvatar(avatarData);
      setActionTypes(actionTypesData);
      setHistory(historyData);
      setFaceOptions(faceOptionsData);
    } catch (error) {
      console.error('Failed to load data:', error);
      showToast('データの読み込みに失敗しました', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleActionClick(actionType: ActionType) {
    if (recording) return;
    
    setRecording(true);
    try {
      await api.createAction({ action_type_id: actionType.id });
      showToast(`${actionType.icon} ${actionType.name}を記録しました！ +${actionType.points}pts`, 'success');
      
      // Reload data to get updated points and history
      const [userData, historyData] = await Promise.all([
        api.getMe(),
        api.getActionHistory(),
      ]);
      setUser(userData);
      setHistory(historyData);
    } catch (error) {
      console.error('Failed to record action:', error);
      showToast('記録に失敗しました', 'error');
    } finally {
      setRecording(false);
    }
  }

  async function handleSaveFaceFeatures(faceFeatures: FaceFeatures, hair: string) {
    try {
      const updatedAvatar = await api.updateFaceFeatures({ face_features: faceFeatures, hair });
      setAvatar(updatedAvatar);
      setShowEditor(false);
      showToast('アバターを更新しました！', 'success');
    } catch (error) {
      console.error('Failed to update avatar:', error);
      showToast('アバターの更新に失敗しました', 'error');
    }
  }

  function showToast(message: string, type: 'success' | 'error') {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1 className="logo">🎮 WorkQuest</h1>
        <div className="userInfo">
          <span className="userName">{user?.name || 'ゲスト'}</span>
          <span className="userLevel">Lv.{user?.level || 1}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {/* Left Panel - Avatar & Stats */}
        <section className="leftPanel">
          <div className="avatarCard">
            <Avatar avatar={avatar || undefined} size="large" />
            <button className="editAvatarButton" onClick={() => setShowEditor(true)}>
              ✏️ カスタマイズ
            </button>
            <div className="stats">
              <div className="statItem">
                <span className="statLabel">ポイント</span>
                <span className="statValue points">{user?.points || 0}</span>
              </div>
              <div className="statItem">
                <span className="statLabel">レベル</span>
                <span className="statValue level">{user?.level || 1}</span>
              </div>
            </div>
          </div>
          
          <div className="progressCard">
            <h3>次のレベルまで</h3>
            <div className="progressBar">
              <div 
                className="progressFill" 
                style={{ width: `${((user?.points || 0) % 100)}%` }}
              />
            </div>
            <span className="progressText">{(user?.points || 0) % 100} / 100 pts</span>
          </div>
        </section>

        {/* Center Panel - Actions */}
        <section className="centerPanel">
          <h2 className="sectionTitle">📝 いい行動を記録</h2>
          <div className="actionGrid">
            {actionTypes.map((actionType) => (
              <ActionButton
                key={actionType.id}
                actionType={actionType}
                onClick={handleActionClick}
                disabled={recording}
              />
            ))}
          </div>
        </section>

        {/* Right Panel - History */}
        <section className="rightPanel">
          <h2 className="sectionTitle">📅 活動履歴</h2>
          <ActionHistory history={history} />
        </section>
      </main>

      {/* Avatar Editor Modal */}
      {showEditor && avatar && faceOptions && (
        <AvatarEditor
          avatar={avatar}
          faceOptions={faceOptions}
          onSave={handleSaveFaceFeatures}
          onClose={() => setShowEditor(false)}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
