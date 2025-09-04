import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import TodosPage from "./pages/TodosPage";
import CreateTodoPage from "./pages/CreateTodoPage";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 border-b">
        <ul className="flex gap-4">
          <li><Link to="/">Todos</Link></li>
          <li><Link to="/create">Create</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<TodosPage />} />
        <Route path="/create" element={<CreateTodoPage />} />
      </Routes>
    </BrowserRouter>
  );
}
