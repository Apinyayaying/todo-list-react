# To-Do List (React + Vite)

A simple to-do list built with React, converted from an original vanilla JavaScript version.
Tasks persist in the browser using `localStorage`.

## Features
- Add, complete, and delete tasks
- Optional due date per task (native date picker), with an "overdue" highlight
- Filter by All / Active / Completed
- Progress bar showing % of tasks completed
- Data persists across page reloads (localStorage)

## Tech stack
React 18, Vite, plain CSS (no UI library)

## Project structure
```
src/
  App.jsx              # Owns the task state, wires everything together
  components/
    TaskForm.jsx        # Input + due date + submit button
    Filters.jsx          # All / Active / Completed buttons
    ProgressBar.jsx     # Completion progress bar
    TaskList.jsx        # Renders the list (or an empty state)
    TaskItem.jsx        # A single task row
```

## Run it locally
```bash
npm install
npm run dev
```
Then open the local URL Vite prints in the terminal (usually http://localhost:5173).

## Build for production
```bash
npm run build
```
Outputs static files to the `dist/` folder, which can be deployed to GitHub Pages, Vercel, or Netlify.
