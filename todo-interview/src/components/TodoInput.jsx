import { useState } from 'react'

// TodoInput is responsible for:
//  1. Keeping track of what the user is currently typing (controlled input).
//  2. Calling `onAdd` with the trimmed text when the user submits.
//  3. Clearing the input field after a successful submission.

// Props:
//   onAdd  (function)  — called with the new todo text string

export default function TodoInput({ onAdd }) {
  // TODO: add a state variable to track the current value of the input field.
  // Name it `inputValue` (or whatever makes sense to you).
  const [inputValue, setInputValue] = useState('')

  const [error, setError] = useState('')

  // TODO: implement handleSubmit.
  // This function should be called when the user clicks "Add" OR presses Enter.
  //
  // Steps:
  //  1. Trim whitespace from inputValue.
  //  2. If the trimmed string is empty, do nothing (return early).
  //     We don't want blank todos in our list!
  //  3. Call onAdd with the trimmed text.
  //  4. Reset inputValue back to '' so the input is cleared.
  const handleSubmit = () => {
    // your code here
    const trimmed = inputValue.trim()
    
    // if (!trimmed) return

    if (!trimmed) {
      setError("It can not be empty.")
      return
    }
    onAdd(trimmed)
    setInputValue('')
    setError('')
  }

  // TODO: implement handleKeyDown.
  // The user should also be able to submit by pressing the Enter key.
  // Check if event.key === 'Enter', and if so call handleSubmit.
  const handleKeyDown = (e) => {
    // your code here
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="todo-input">
      {/* TODO: wire up the input element.
          - value should be controlled by inputValue.
          - onChange should update inputValue as the user types.
          - onKeyDown should call handleKeyDown.
          - Add a placeholder like "What needs to be done?" */}
      <input
        type="text"
        className="todo-input__field"
        placeholder="What needs to be done?"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      {/* TODO: attach handleSubmit to the button's onClick. */}
      <button className="todo-input__btn" onClick={handleSubmit}>
        Add
      </button>
          {error && <p className="error">{error}</p>}
    </div>
  )
}
