// src/context/TasksContext.jsx
import { createContext, useContext, useState, useMemo } from "react";

const TasksContext = createContext();
export const useTasks = () => useContext(TasksContext);

export const TasksProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  const addTask = (text) => {
    setTasks(prev => [
      ...prev,
      { id: Date.now(), text, completed: false }
    ]);
  };

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Мемоизация (задача №5)
  const { completed, uncompleted } = useMemo(() => {
    return {
      completed: tasks.filter(t => t.completed),
      uncompleted: tasks.filter(t => !t.completed)
    };
  }, [tasks]);

  return (
    <TasksContext.Provider value={{ tasks, addTask, toggleTask, completed, uncompleted }}>
      {children}
    </TasksContext.Provider>
  );
};
