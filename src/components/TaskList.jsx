// src/components/TaskList.jsx
import { useTasks } from "../context/TasksContext";
import TaskItem from "./TaskItem";
import styles from "./TaskList.module.scss";

export default function TaskList() {
  const { completed, uncompleted } = useTasks();

  return (
    <div className={styles.wrapper}>
      <div>
        <h3>Незавершенные</h3>
        {uncompleted.length === 0 && <p>Пусто</p>}
        {uncompleted.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>

      <div>
        <h3>Завершенные</h3>
        {completed.length === 0 && <p>Пусто</p>}
        {completed.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
