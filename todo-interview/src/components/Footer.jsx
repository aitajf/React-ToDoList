// Footer sits at the bottom of the app and shows a summary of remaining tasks.

// Props:
//   activeCount  (number)  — the number of todos that are NOT completed

export default function Footer({ activeCount, completedCount, onClearCompleted }) {
  return (
    <footer className="footer">
      {/* TODO: display a human-readable count of remaining tasks.
          Examples:
            activeCount === 0 → "All done! 🎉"
            activeCount === 1 → "1 task left"
            activeCount > 1  → "3 tasks left"

          Think about how to handle the singular vs plural form of "task".
          Hint: you can use a ternary or a small helper variable. */}
      <span className="footer__count">
        {activeCount === 0
          ? 'All done!'
          : `${activeCount} ${activeCount === 1 ? 'task' : 'tasks'} left`}
      </span>

      {completedCount > 0 && (
        <button className="footer__clear" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </footer>
  )
}
