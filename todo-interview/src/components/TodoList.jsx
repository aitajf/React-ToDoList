import TodoItem from './TodoItem'

// TodoList renders the filtered list of todos.
// It does NOT manage any state — it just maps over the array it receives
// and renders a <TodoItem /> for each entry.

// Props:
//   todos     (array)     — the already-filtered list of todo objects
//   onToggle  (function)  — called with a todo's id when the checkbox is clicked
//   onDelete  (function)  — called with a todo's id when the delete button is clicked

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  // TODO: handle the empty state.
  // If the `todos` array is empty, render a friendly message instead of an
  // empty list — e.g. "No tasks here!" or "Nothing to show."
  // Hint: you can use an early return or a ternary inside the JSX.

  if (todos.length === 0) {
    return <p className="todo-list--empty">Nothing to show.</p>
  }

  return (
    <ul className="todo-list">
      {/* TODO: map over `todos` and render a <TodoItem /> for each one.
          Each TodoItem needs:
            - key     → use todo.id (React requires a unique key on list items)
            - todo    → the full todo object
            - onToggle → pass the handler through
            - onDelete → pass the handler through */}
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}
