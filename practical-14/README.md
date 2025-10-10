# Job Portal with Resume Upload

A simple job portal application with resume upload functionality built with Express.js.

## Features

- Upload resume files (PDF only)
- 2MB file size limit
- View list of uploaded resumes
- Clean black and white theme
- Input validation and error handling

## Tech Stack

- Express.js
- EJS Templates
- Multer for file uploads
- Node.js File System+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## How to Run

1. Install the dependencies:
   ```
   npm install
   ```

2. Start the application:
   ```
   npm start
   ```

3. Access the application at:
   ```
   http://localhost:3000
   ```

## Usage

1. Visit the home page to upload resumes
2. Only PDF files up to 2MB are accepted
3. Go to the "Uploaded Resumes" page to view all resumes
4. Use the "Refresh List" button to update the file list
