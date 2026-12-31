Live Demo [react-todo-list-tawny-ten.vercel.app]
# ToDo List Project

A simple task management application built with React and Material UI.

I built this project to practice React, manage state using Context API, and work with Local Storage.

## Features

- Add new tasks.
- Edit task titles and descriptions.
- Delete tasks with a confirmation dialog.
- Mark tasks as completed or uncompleted.
- Filter tasks by status.
- Save tasks in Local Storage.
- Display notifications using Snackbar.
- Arabic interface with RTL support.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- React.js
- Material UI (MUI)
- Vite
- React Context API
- Local Storage
- UUID

## Project Structure

    public/
    ├── fonts/
    ├── favicon.svg
    └── icons.svg

    src/
    ├── assets/
    ├── components/
    │   ├── MySnackBar.jsx
    │   ├── Todo.jsx
    │   └── ToDoLIst.jsx
    ├── context/
    │   ├── ToastContext.jsx
    │   └── TodoContext.js
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── main.jsx

## Getting Started

### 1. Clone the repository

    git clone YOUR_REPOSITORY_URL

### 2. Open the project folder

    cd "ToDo List Project"

### 3. Install dependencies

    npm install

### 4. Run the project

    npm run dev

Open the local URL shown in the terminal.

## Available Scripts

- `npm run dev` - Start the development server.
- `npm run build` - Build the project for production.
- `npm run preview` - Preview the production build.
- `npm run lint` - Check the code for linting errors.

## State Management

The project uses React Context API to share data between components.

- TodoContext: Manages tasks and their state.
- ToastContext: Manages notifications.

## Local Storage

Tasks are saved in the browser's Local Storage, so they remain available after refreshing the page.

## Future Improvements

- Add task priorities.
- Add due dates.
- Add a search feature.
- Add light and dark mode switching.

## Author

Ahmed Mohmed

## License

No license has been specified for this project.
