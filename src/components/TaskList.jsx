import { useState } from "react";
import TaskItem from "./TaskItem";
import styles from "./TaskListStyling.module.css";

export default function TaskList({ tasks, setTasks }) {
  const [text, setText] = useState("");

  function addTask() {
    if (!text.trim()) return;

    const newTask = {
      
      id: `${Date.now()}-${Math.random()}`,
      text,
      priority: "Medium",
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setText("");
  }

  function updateTask(id, changes) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, ...changes } : t)));
  }

  return (
    <section className={styles.card}>
      <h2 className={styles.title}>Tasks</h2>

      <div className={styles.inputRow}>
        <input
          className={styles.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..."
        />
        <button className={styles.button} onClick={addTask}>
          Add
        </button>
      </div>

      <div className={styles.list}>
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} update={updateTask} />
        ))}
      </div>
    </section>
  );
}
