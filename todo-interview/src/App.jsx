import { useState, useEffect } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import FilterBar from './components/FilterBar'
import Footer from './components/Footer'
import './App.css'

// Some sample todos are provided so you can see the UI right away.
// Feel free to change or remove them.
const STORAGE_KEY = 'todos_app_data'

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const initialTodos = loadTodos() || [
  { id: 1, text: 'Learn React hooks', completed: true },
  { id: 2, text: 'Build this todo app', completed: false },
  { id: 3, text: 'Write clean code', completed: false },

]

export default function App() {
  // --- STATE ---

  const [todos, setTodos] = useState(initialTodos ) 

  // TODO: add a second piece of state for the active filter.
  // The filter can be one of three string values: 'all', 'active', or 'completed'.
  // Default value should be 'all'.
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  // --- DERIVED DATA ---

  // TODO: compute `filteredTodos` from `todos` and `filter`.
  // - 'all'       → return every todo
  // - 'active'    → return only todos where completed === false
  // - 'completed' → return only todos where completed === true
  // Hint: Array.filter() is your friend here.

  const filteredTodos =
    filter === 'all'
      ? todos
      : filter === 'active'
        ? todos.filter(t => !t.completed)
        : todos.filter(t => t.completed)
  // TODO: compute `activeCount` — the number of todos that are NOT completed.
  // This value will be passed to <Footer /> so the user can see "X tasks left".
  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  // --- HANDLERS ---

  // TODO: implement addTodo(text).
  // - It receives a string `text` from <TodoInput />.
  // - Create a new todo object: { id, text, completed: false }.
  //   Use Date.now() or Math.random() as a quick unique id.
  // - Add it to the todos array WITHOUT mutating state directly.
  //   Hint: spread operator → setTodos([...todos, newTodo])
  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false }
    ////text- inputdan gələn yazıdır.

    setTodos(prev => [...prev, newTodo])  ////todo siyahısına yeni elementi əlavə edir.
    ////prev- əvvəlki todos state-idir

    //// prev arrayini kopyala sonuna newTodo əlavə et
  }

  // TODO: implement deleteTodo(id).
  // - It receives the id of the todo to remove.
  // - Return a new array that excludes the todo with that id.
  //   Hint: todos.filter(...)
  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  // TODO: implement toggleTodo(id).
  // - It receives the id of the todo to flip.
  // - Map over todos and toggle `completed` only for the matching id.
  //   All other todos should stay exactly the same.
  //   Hint: todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
  const toggleTodo = (id) => {
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
      ////map()-array-dəki hər element üzərində işləyir və yeni array yaradır
    )
  }

  const clearCompleted = () => {
    setTodos(prev => prev.filter(t => !t.completed))
  }

  const editTodo = (id, newText) => {
    setTodos(prev =>
      prev.map(t => t.id === id ? { ...t, text: newText } : t)
    )
  }

  // --- RENDER ---

  return (

    <div className="app">
      <h1 className="app-title">My Todo List</h1>

      {/* TodoInput needs a way to tell App about the new text the user typed.
          Pass the addTodo handler down as a prop. */}
      <TodoInput onAdd={addTodo} />
      {/* FilterBar needs to know the current filter so it can highlight
          the active button, and it needs a way to change the filter.
          Pass both as props. */}
      <FilterBar currentFilter={filter} onFilterChange={setFilter} />

      {/* TodoList receives the already-filtered list plus the two handlers
          so each TodoItem can trigger toggle and delete. */}
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />

      {/* Footer just shows how many active tasks remain. */}
      <Footer
        activeCount={activeCount}
        completedCount={completedCount}
        onClearCompleted={clearCompleted}
      />
    </div>
  )
}