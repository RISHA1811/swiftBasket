# Login App

## Overview
The Login App is a full-stack application that provides user authentication functionality. It consists of a backend built with Node.js and Express, and a frontend using EJS for templating. This project allows users to log in using their email and password.

## Project Structure
The project is organized into two main directories: `backend` and `frontend`.

```
login-app
├── backend
│   ├── src
│   │   ├── app.js                # Entry point for the backend application
│   │   ├── routes
│   │   │   └── auth.js           # Authentication routes
│   │   └── controllers
│   │       └── authController.js  # Authentication logic
│   ├── package.json               # Backend dependencies and scripts
│   └── README.md                  # Backend documentation
├── frontend
│   ├── public
│   │   ├── css
│   │   │   └── style.css          # CSS styles for the frontend
│   │   └── js
│   │       └── login.js           # Frontend JavaScript logic
│   ├── views
│   │   └── login.ejs              # EJS template for the login page
│   └── README.md                  # Frontend documentation
└── README.md                      # Main project documentation
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd login-app
   ```

2. Install backend dependencies:
   ```
   cd backend
   npm install
   ```

3. Install frontend dependencies (if applicable):
   ```
   cd frontend
   npm install
   ```

### Running the Application

1. Start the backend server:
   ```
   cd backend
   node src/app.js
   ```

2. Open the frontend in your browser:
   Navigate to `http://localhost:3000` (or the port specified in your backend configuration).

## API Endpoints
- **POST /login**: Authenticates a user with email and password.
- **GET /logout**: Logs out the user.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.