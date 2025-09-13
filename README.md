# React Task Management with Form Validation

This is a React application that demonstrates basic form validation for task management, as specified in Task 9 requirements.

## Features

- **Task Management**: Add, view, toggle completion, and delete tasks
- **Form Validation**: Prevents submission of empty tasks
- **Error Handling**: Displays user-friendly error messages
- **Responsive Design**: Works on desktop and mobile devices

## Validation Requirements Met

✅ **Prevent Empty Submission**: The form checks if the input value is empty before submission
✅ **Error Message Display**: Shows "Please enter a task." when validation fails
✅ **Error State Management**: Uses React state to manage error messages
✅ **Error Clearing**: Clears errors on successful submission and when user starts typing
✅ **Red Error Styling**: Error messages are displayed in red color
✅ **Validation Timing**: Validation only occurs after submit button click, not while typing

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── App.js          # Main component with form validation logic
├── App.css         # Styling including red error message styling
├── index.js        # React app entry point
└── index.css       # Global styles
```

## Key Implementation Details

- **Form Validation**: Implemented in the `handleSubmit` function
- **Error State**: Managed with `useState` hook
- **Conditional Rendering**: Error message only shows when `error` state is not empty
- **User Experience**: Error clears when user starts typing or submits successfully
