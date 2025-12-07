// src/components/TaskInput.jsx
import { useState } from "react";
import { useTasks } from "../context/TasksContext";

export default function TaskInput() {
  const [value, setValue] = useState("");
  const { addTask } = useTasks();

  const handleAdd = () => {
    if (!value.trim()) return;
    addTask(value);
    setValue("");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="Введите задачу..."
      />
      <button onClick={handleAdd}>Добавить</button>
    </div>
  );
}
