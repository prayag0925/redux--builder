📌 Redux Builder – Task Builder Application
📖 Project Overview

Redux Builder is a simple Task Builder Application developed using React.js and Redux Toolkit.
This project demonstrates how global state management works in React using Redux Toolkit and the builder pattern.

The application allows users to:

Add tasks

View task list

Delete tasks

All task data is managed centrally using the Redux store.

🎯 Objectives

The main objectives of this project are:

To understand Redux architecture and data flow

To manage global state efficiently in React

To implement Redux Toolkit using builder pattern

To separate UI logic and business logic

🛠️ Technologies Used

React.js

Redux Toolkit

React Redux

JavaScript (ES6)

HTML

CSS

🏗️ System Architecture
Core Components

UI Components – Handle user interaction

Redux Store – Stores global application state

Actions – Define what action needs to be performed

Reducers – Update the state based on actions

🔄 Redux Builder App Flow
Flow Explanation

User interacts with UI (Add / Delete button)

UI dispatches an action

Reducer handles the action using builder pattern

Redux store updates the state

UI automatically re-renders with updated state

One-Line Flow
UI → Dispatch Action → Reducer → Store Update → UI Re-render

📂 Folder Structure
src/
│
├── app/
│   └── store.js
│
├── features/
│   └── tasks/
│       └── taskSlice.js
│
├── components/
│   └── TaskList.jsx
│
├── App.jsx
├── main.jsx
└── index.css

⚙️ Redux Store Configuration

The Redux store is configured using configureStore() from Redux Toolkit.
The store holds the global state of tasks.

configureStore({
  reducer: {
    tasks: taskReducer
  }
})

🧩 Redux Slice (Builder Pattern)

createSlice() is used to create reducers and actions

Builder pattern helps keep reducer logic clean

Actions included:

addTask

deleteTask

🖥️ UI Component Interaction

useDispatch() is used to send actions to Redux

useSelector() is used to read data from Redux store

UI automatically updates when state changes

✨ Features

Add new task

View task list

Delete task

Centralized state management using Redux Toolkit

Clean and professional UI with red theme

📸 Screenshots
🏠 Task Builder UI

<img width="1688" height="330" alt="localhost_5174_" src="https://github.com/user-attachments/assets/21e784f9-d3f1-4262-a666-b170b4f6cff9" />


▶️ How to Run the Project

Clone the repository

Install dependencies

npm install


Start the application

npm run dev

📌 Conclusion

This project successfully demonstrates how Redux Toolkit manages global state in a React application using a clean and predictable builder flow.
The architecture ensures better maintainability, scalability, and clear separation of concerns.
