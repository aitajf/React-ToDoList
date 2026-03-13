// TodoItem represents a single row in the list.
// It shows the todo text, a checkbox to toggle completion, and a delete button.

// Props:
//   todo      (object)    — { id, text, completed }
//   onToggle  (function)  — called with todo.id when the checkbox changes
//   onDelete  (function)  — called with todo.id when the delete button is clicked

import { useState, useRef, useEffect } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editing && inputRef.current) {
      ////Bu input elementinə birbaşa çatmaq üçündür.
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])

  const handleDoubleClick = () => {
    setEditing(true)
    setEditText(todo.text)
  }

  const handleEditSubmit = () => {
    const trimmed = editText.trim()
    if (trimmed) {
      onEdit(todo.id, trimmed)
    }
    setEditing(false)
  }

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') handleEditSubmit()
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setEditing(false)
    }
  }

  return (
    <li className={`todo-item ${todo.completed ? 'todo-item--done' : ''} ${editing ? 'todo-item--editing' : ''}`}>

      {/* TODO: add a checkbox input.
          - type="checkbox"
          - checked should reflect todo.completed
          - onChange should call onToggle with todo.id
          Hint: onChange={(e) => onToggle(todo.id)} */}
      <input
        type="checkbox"
        className="todo-item__checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {/* TODO: render the todo text inside a <span>.
          When todo.completed is true, apply a CSS class that adds a
          line-through style so the user can see it's done.
          The class `todo-item--done` is already toggled on the <li> above —
          you can style the span through that parent class in your CSS. */}
      {editing ? (
        <input
          ref={inputRef}
          type="text"
          className="todo-item__edit"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEditSubmit}
          onKeyDown={handleEditKeyDown}
        />
      ) : (
        <span className="todo-item__text" onDoubleClick={handleDoubleClick}>{todo.text}</span>
      )}

      {/* TODO: add a delete button.
          - onClick should call onDelete with todo.id
          - Label it "✕" or "Delete" — your choice */}
      {!editing && (
        <button className="todo-item__delete" onClick={() => onDelete(todo.id)}>
          &times;
        </button>
      )}
    </li>
  )
}

