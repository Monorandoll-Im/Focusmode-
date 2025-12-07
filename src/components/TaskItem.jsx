import styles from "./TaskItemStyling.module.css";

export default function TaskItem({ task, update }) {
  const textClass = task.completed
    ? `${styles.text} ${styles.completed}`
    : styles.text;

  return (
    <div className={styles.row}>
      <div className={styles.left}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => update(task.id, { completed: !task.completed })}
        />
        <span className={textClass}>{task.text}</span>
      </div>

      <select
        className={styles.prioritySelect}
        value={task.priority}
        onChange={(e) => update(task.id, { priority: e.target.value })}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
    </div>
  );
}
