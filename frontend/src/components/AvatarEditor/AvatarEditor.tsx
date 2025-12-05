import { useState } from 'react';
import type { Avatar as AvatarType, FaceFeatures, FaceFeatureOptions } from '../../types';
import { Avatar } from '../Avatar';
import styles from './AvatarEditor.module.css';

interface AvatarEditorProps {
  avatar: AvatarType;
  faceOptions: FaceFeatureOptions;
  onSave: (faceFeatures: FaceFeatures, hair: string) => void;
  onClose: () => void;
}

const categoryLabels: Record<string, string> = {
  face_shape: '輪郭',
  eyes: '目',
  ears: '耳',
  nose: '鼻',
  lips: '唇',
  chin: '顎',
  beard: '顎髭',
  hair: '髪型',
};

const categoryOrder = ['face_shape', 'eyes', 'ears', 'nose', 'lips', 'chin', 'beard', 'hair'];

export function AvatarEditor({ avatar, faceOptions, onSave, onClose }: AvatarEditorProps) {
  const [editedFeatures, setEditedFeatures] = useState<FaceFeatures>({
    ...avatar.face_features,
  });
  const [editedHair, setEditedHair] = useState(avatar.equipped_items.hair || 'hair_default');
  const [selectedCategory, setSelectedCategory] = useState('face_shape');

  const handleFeatureChange = (category: string, value: string) => {
    if (category === 'hair') {
      setEditedHair(value);
    } else {
      setEditedFeatures(prev => ({
        ...prev,
        [category]: value,
      }));
    }
  };

  const handleSave = () => {
    onSave(editedFeatures, editedHair);
  };

  // Create a preview avatar with current edits
  const previewAvatar: AvatarType = {
    ...avatar,
    face_features: editedFeatures,
    equipped_items: {
      ...avatar.equipped_items,
      hair: editedHair,
    },
  };

  const currentOptions = faceOptions[selectedCategory] || [];
  const currentValue = selectedCategory === 'hair' 
    ? editedHair 
    : editedFeatures[selectedCategory as keyof FaceFeatures];

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>アバターをカスタマイズ</h2>
          <button className={styles.closeButton} onClick={onClose}>×</button>
        </div>

        <div className={styles.content}>
          {/* Preview */}
          <div className={styles.previewSection}>
            <Avatar avatar={previewAvatar} size="large" />
          </div>

          {/* Editor */}
          <div className={styles.editorSection}>
            {/* Category tabs */}
            <div className={styles.categoryTabs}>
              {categoryOrder.map(cat => (
                <button
                  key={cat}
                  className={`${styles.categoryTab} ${selectedCategory === cat ? styles.active : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {categoryLabels[cat]}
                </button>
              ))}
            </div>

            {/* Options grid */}
            <div className={styles.optionsGrid}>
              {currentOptions.map(option => (
                <button
                  key={option.id}
                  className={`${styles.optionButton} ${currentValue === option.id ? styles.selected : ''}`}
                  onClick={() => handleFeatureChange(selectedCategory, option.id)}
                >
                  <span className={styles.optionName}>{option.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button className={styles.cancelButton} onClick={onClose}>
            キャンセル
          </button>
          <button className={styles.saveButton} onClick={handleSave}>
            保存する
          </button>
        </div>
      </div>
    </div>
  );
}

