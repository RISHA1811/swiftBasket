# Backend README

## Overview
This is the backend component of the Login App, built using Node.js and Express. It provides the necessary API endpoints for user authentication, including login and password management.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the backend directory:
   ```
   cd login-app/backend
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the backend server, run the following command:
```
npm start
```
The server will run on `http://localhost:3000` by default.

### API Endpoints
- **POST /api/login**
  - Description: Authenticates a user with email and password.
  - Request Body: 
    ```json
    {
      "email": "user@example.com",
      "password": "yourpassword"
    }
    ```
  - Response: 
    - Success: Returns user data and a token.
    - Error: Returns an error message.

- **POST /api/forgot-password**
  - Description: Initiates the password recovery process.
  - Request Body: 
    ```json
    {
      "email": "user@example.com"
    }
    ```
  - Response: 
    - Success: Returns a success message.
    - Error: Returns an error message.

### Folder Structure
- `src/app.js`: Entry point of the application.
- `src/routes/auth.js`: Defines authentication routes.
- `src/controllers/authController.js`: Contains authentication logic.

### License
This project is licensed under the MIT License. See the LICENSE file for details.