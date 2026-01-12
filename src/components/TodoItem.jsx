function TodoItem({ todo, deleteTodo, toggleTodo }) {
    return (
      <li>
        <span
          style={{
            textDecoration: todo.done ? "line-through" : "none"
          }}
        >
          {todo.text}
        </span>
        {!todo.done && (
          <button onClick={() => toggleTodo(todo.id)}>
            Выполнить
          </button>
        )}
        <button onClick={() => deleteTodo(todo.id)}>
          Удалить
        </button>
      </li>
    );
  }
  export default TodoItem;
  