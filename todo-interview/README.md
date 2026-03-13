# 📋 Todo App — Interview Task

**Level:** Junior Frontend Developer  
**Stack:** React 18 + JavaScript (ES6+)  
**Time:** 3–4 hours

---

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Your Task

The project structure and UI skeleton are already in place.  
Your job is to **make it work** by filling in the `// TODO` comments throughout the code.

### Files to work on

| File | What to implement |
|------|-------------------|
| `src/App.jsx` | `addTodo`, `deleteTodo`, `toggleTodo`, `filteredTodos`, `activeCount` |
| `src/components/TodoInput.jsx` | Controlled input, submit on click & Enter, empty-string guard |
| `src/components/TodoList.jsx` | Map todos → TodoItem, empty state message |
| `src/components/TodoItem.jsx` | Checkbox, text, delete button |
| `src/components/FilterBar.jsx` | Render filter buttons, highlight active one |
| `src/components/Footer.jsx` | Display remaining task count |
| `src/App.css` | Style `.filter-bar__btn--active` and completed todo text |

> **Tip:** Start with `App.jsx` — once the state and handlers work, the components are straightforward.

---

## Requirements

- [ ] Add a new todo (no blank todos allowed)
- [ ] Delete a todo
- [ ] Toggle a todo as completed / not completed
- [ ] Filter by All / Active / Completed
- [ ] Show count of remaining active tasks
- [ ] At least 3 separate components (already scaffolded for you)

## Bonus (optional)

- [ ] Persist todos to `localStorage` using `useEffect`
- [ ] "Clear completed" button
- [ ] Inline edit on double-click
- [ ] Animations / transitions

---

## Submission

Please share a **public GitHub repository** link.  
Include a short note in your reply about:
- What you completed
- Anything you skipped and why
- Any decisions or trade-offs you made