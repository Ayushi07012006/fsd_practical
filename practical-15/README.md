# Library Portal with Session Management

This project demonstrates how to implement user sessions in a web application using Express.js. The application provides:

- A login form where users enter their name
- Session creation to store user data (name and login time)
- A profile page displaying session information
- Logout functionality to destroy the session

## Technologies Used

- Express.js - Web framework
- express-session - Session management middleware
- EJS - Templating engine for views+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Features

- User authentication with session management
- Profile page showing session details (username and login time)
- Session timeout after 1 hour
- Responsive UI with gradient background

## Running the Application

1. Install dependencies:
   ```
   npm install
   ```

2. Start the server:
   ```
   npm start
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Usage

1. Enter your name on the login page
2. View your session details on the profile page
3. Click "Logout" to end your session
