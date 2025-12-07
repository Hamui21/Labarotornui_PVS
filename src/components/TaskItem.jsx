// src/components/TaskItem.jsx
import styles from "./TaskItem.module.scss";
import { useTasks } from "../context/TasksContext";

export default function TaskItem({ task }) {
  const { toggleTask } = useTasks();

  return (
    <div className={styles.task}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />
      <span className={task.completed ? styles.done : ""}>{task.text}</span>
    </div>
  );
}
