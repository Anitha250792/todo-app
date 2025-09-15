import { useSelector, useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../redux/todoSlice";

export default function TodoList() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return (
    <ul className="space-y-2">
      {todos.length === 0 && (
        <p className="text-gray-500 text-center">No tasks yet!</p>
      )}
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex justify-between items-center p-2 bg-gray-50 rounded-lg shadow-sm"
        >
          <span
            onClick={() => dispatch(toggleTodo(todo.id))}
            className={`flex-1 cursor-pointer ${
              todo.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {todo.text}
          </span>
          <button
            onClick={() => dispatch(deleteTodo(todo.id))}
            className="ml-3 text-red-500 hover:text-red-700"
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}
