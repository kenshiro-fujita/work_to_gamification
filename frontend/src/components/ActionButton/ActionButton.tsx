import type { ActionType } from '../../types';
import styles from './ActionButton.module.css';

interface ActionButtonProps {
  actionType: ActionType;
  onClick: (actionType: ActionType) => void;
  disabled?: boolean;
}

export function ActionButton({ actionType, onClick, disabled }: ActionButtonProps) {
  return (
    <button
      className={styles.button}
      onClick={() => onClick(actionType)}
      disabled={disabled}
      data-category={actionType.category}
    >
      <span className={styles.icon}>{actionType.icon}</span>
      <div className={styles.content}>
        <span className={styles.name}>{actionType.name}</span>
        <span className={styles.points}>+{actionType.points} pts</span>
      </div>
    </button>
  );
}

