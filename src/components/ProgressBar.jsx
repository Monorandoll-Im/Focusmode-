import styles from "./ProgressBarStyling.module.css";

export default function Progress({ tasks, focusMinutes }) {
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <section className={styles.card}>
      <h2 className={styles.title}>Daily Progress</h2>
      <p className={styles.item}>
        Tasks Completed: <strong>{completed}</strong>
      </p>
      <p className={styles.item}>
        Focus Minutes: <strong>{focusMinutes}</strong>
      </p>
    </section>
  );
}
