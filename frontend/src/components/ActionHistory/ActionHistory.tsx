import type { ActionHistory as ActionHistoryType } from '../../types';
import styles from './ActionHistory.module.css';

interface ActionHistoryProps {
  history: ActionHistoryType[];
}

export function ActionHistory({ history }: ActionHistoryProps) {
  if (history.length === 0) {
    return (
      <div className={styles.empty}>
        <p>まだ記録がありません</p>
        <p className={styles.hint}>いい行動を記録してみましょう！</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {history.map((day) => (
        <div key={day.date} className={styles.daySection}>
          <div className={styles.dayHeader}>
            <span className={styles.date}>{formatDate(day.date)}</span>
            <span className={styles.totalPoints}>+{day.total_points} pts</span>
          </div>
          <div className={styles.actions}>
            {day.actions.map((action) => (
              <div key={action.id} className={styles.actionItem}>
                <span className={styles.actionIcon}>{action.action_type.icon}</span>
                <div className={styles.actionContent}>
                  <span className={styles.actionName}>{action.action_type.name}</span>
                  {action.note && <span className={styles.actionNote}>{action.note}</span>}
                </div>
                <span className={styles.actionPoints}>+{action.points_earned}</span>
                <span className={styles.actionTime}>{formatTime(action.created_at)}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (dateStr === today.toISOString().split('T')[0]) {
    return '今日';
  }
  if (dateStr === yesterday.toISOString().split('T')[0]) {
    return '昨日';
  }

  return date.toLocaleDateString('ja-JP', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  });
}

function formatTime(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleTimeString('ja-JP', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

