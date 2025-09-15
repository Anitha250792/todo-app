import TodoList from "./components/TodoList";
import AddTodo from "./components/AddTodo";

export default function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-4">Todo List ✅</h1>
        <AddTodo />
        <TodoList />
      </div>
    </div>
  );
}
