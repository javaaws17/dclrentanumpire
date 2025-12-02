# React Login App

This is a simple React application that includes a login page and a dashboard for authenticated users. The application demonstrates the use of React Router for navigation, context for managing authentication state, and custom hooks for accessing authentication logic.

## Features

- User authentication with a login form
- Protected routes that only authenticated users can access
- Responsive design with reusable components
- Basic form validation

## Project Structure

```
react-login-app
├── public
│   └── index.html          # Main HTML file
├── src
│   ├── index.tsx          # Entry point of the application
│   ├── App.tsx            # Main App component with routing
│   ├── pages
│   │   ├── LoginPage.tsx  # Login page component
│   │   └── Dashboard.tsx   # Dashboard component for authenticated users
│   ├── components
│   │   ├── auth
│   │   │   ├── LoginForm.tsx    # Component for the login form
│   │   │   └── PrivateRoute.tsx  # Wrapper for protected routes
│   │   ├── common
│   │   │   └── Header.tsx        # Header component for navigation
│   │   └── ui
│   │       └── Button.tsx        # Reusable button component
│   ├── context
│   │   └── AuthContext.tsx       # Context for authentication state
│   ├── services
│   │   └── authService.ts         # Authentication service functions
│   ├── hooks
│   │   └── useAuth.ts             # Custom hook for authentication
│   ├── utils
│   │   └── validators.ts           # Validation functions for forms
│   ├── styles
│   │   └── globals.css             # Global CSS styles
│   └── types
│       └── index.ts                # TypeScript types and interfaces
├── package.json                    # npm configuration file
├── tsconfig.json                   # TypeScript configuration file
└── README.md                       # Project documentation
```

## Getting Started

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd react-login-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## License

This project is licensed under the MIT License.