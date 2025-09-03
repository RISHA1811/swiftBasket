# Frontend README

# Login App Frontend

This is the frontend part of the Login App project. It is built using EJS for templating and includes styles and scripts for the login functionality.

## Project Structure

```
frontend
├── public
│   ├── css
│   │   └── style.css        # CSS styles for the frontend application
│   └── js
│       └── login.js         # JavaScript for handling frontend logic
├── views
│   └── login.ejs            # EJS template for the login page
```

## Setup Instructions

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd login-app/frontend
   ```

2. **Install dependencies**:
   Ensure you have Node.js installed. Then run:
   ```
   npm install
   ```

3. **Run the frontend**:
   The frontend is served through the backend. Make sure the backend server is running to access the frontend.

## Usage

- Navigate to the login page to access the login form.
- The form includes fields for email and password.
- Ensure that the password is exactly 10 digits long for validation.

## Development

- To modify styles, edit the `style.css` file located in the `public/css` directory.
- For frontend logic, update the `login.js` file in the `public/js` directory.
- The `login.ejs` file in the `views` directory can be modified to change the structure of the login page.

## Contributing

Feel free to submit issues or pull requests for any improvements or bug fixes.