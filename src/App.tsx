// src/App.jsx
import Counter from "./components/Counter";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import { TasksProvider } from "./context/TasksContext";
import styles from "./App.module.scss";

export default function App() {
  return (
    <TasksProvider>
      <div className={styles.app}>
        <h1>Лабораторная работа</h1>
        <Counter />
        <TaskInput />
        <TaskList />
      </div>
    </TasksProvider>
  );
}
