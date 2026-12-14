<div align="center">

# To-Do List

**A lightweight To-Do List web application built with Vanilla JavaScript, semantic HTML5, and clean CSS3.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[Overview](#overview) · [Features](#features) · [Getting Started](#getting-started) · [Project Structure](#project-structure) · [How It Works](#how-it-works)

</div>

---

## Overview

**To-Do List** is a clean, client-side task management application designed around simplicity and clarity. Rather than relying on external frameworks or build tools, the application dynamically constructs its entire interface using native DOM APIs and persists tasks directly in the browser via `localStorage`.

---

## Features

- **Add Tasks** — Toggleable task form keeps the interface uncluttered until needed.
- **Edit Tasks** — Reopen any existing task card inside the shared form to update its text in place.
- **Delete Tasks** — Remove tasks with a single click; safely closes and resets the form if the task being edited is deleted.
- **Automatic Persistence** — Saves and restores your task list automatically using browser `localStorage`.
- **Input Validation** — Trims leading and trailing whitespace and prevents saving empty or whitespace-only tasks.
- **Responsive Card Layout** — Centered layout (`max-width: 440px`) with clean task cards and automatic word wrapping (`overflow-wrap: anywhere`) for long entries.
- **Zero Build Setup** — Runs directly in any modern web browser with no packages, bundlers, or server required.

---

## Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Markup** | HTML5 | Minimal `<main id="app">` mount point and script/stylesheet loading |
| **Styling** | CSS3 | Centered container layout, form spacing, and `.task-card` styling |
| **Logic & UI** | Vanilla JavaScript | Dynamic DOM creation, CRUD state management, and event handling |
| **Persistence** | Web Storage API | Client-side JSON persistence via `localStorage` (`"todo-tasks"`) |

---

## Getting Started

### Prerequisites

Any modern web browser (Chrome, Edge, Firefox, Safari). No Node.js, package manager, or build step is required.

### Installation & Usage

1. **Clone the repository**

   ```bash
   git clone https://github.com/atharv-0610/TO-DO-list.git
   cd TO-DO-list
   ```

2. **Open the application**

   - **Direct open:** Double-click `index.html` to launch it in your default browser.
   - **Local server (optional):** Serve the directory using any static server, for example:

     ```bash
     # Python 3
     python -m http.server 8000
     ```

     Then visit `http://localhost:8000` in your browser.

---

## Project Structure

```text
TO-DO-list/
├── index.html    # Entry HTML document with <main id="app"> mount container
├── style.css     # Layout, typography, and .task-card component styles
├── script.js     # Dynamic DOM rendering, CRUD handlers, and localStorage sync
└── README.md     # Project documentation
```

---

## How It Works

The application initializes from `index.html` by loading `style.css` and executing `script.js` with `defer`:

1. **State Hydration:** On load, `script.js` reads saved tasks from `localStorage.getItem("todo-tasks")` and parses them into the in-memory `tasks` array.
2. **DOM Construction:** Core UI elements (`<h1>`, `Add` button, hidden `<form>`, and `<ul id="task-list">`) are created programmatically and mounted into `#app`.
3. **Unified Add/Edit Flow:** `openForm(task)` opens the shared form either empty (when `task === null` to add a new task) or pre-filled (when editing an existing task). Submitting trims the input, updates `tasks`, resets and hides the form via `closeForm()`, and calls `saveTasks()`.
4. **Render & Sync:** `saveTasks()` serializes `tasks` to `localStorage` and invokes `renderTasks()`, which clears `#task-list` with `replaceChildren()` and renders each item via `createTaskCard(task)`.

---

## Future Ideas

Potential enhancements if you want to expand the project further:

- Mark tasks as completed with a checkbox and completion state
- Add keyboard shortcuts (e.g., `Escape` to cancel editing)
- Filter tasks by status (*All*, *Active*, *Completed*)
- Add dark/light theme support and confirmation before clearing tasks

---

## Author

**Atharv Walekar** — [@atharv-0610](https://github.com/atharv-0610)
