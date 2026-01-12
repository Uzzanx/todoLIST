import { useState } from "react";

function TodoForm({ addTodo }) {
  const [value, setValue] = useState("");
  const handleSubmit = () => {
    if (value.trim() === "") return;
    addTodo(value);
    setValue("");
  };
  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Введите задачу"
      />
      <button onClick={handleSubmit}>Добавить</button>
    </div>
  );
}
export default TodoForm;
