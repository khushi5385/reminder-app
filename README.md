# React Reminder App

A beautiful and interactive reminder application built with React. This app helps you keep track of your tasks with sound notifications and an attractive UI.

## Features

- **Task Management**: Create, edit, and delete tasks with ease
- **Priority Levels**: Set high, medium, or low priority for your tasks
- **Due Dates**: Set due dates and times for your tasks
- **Sound Notifications**: Receive audio alerts when tasks are due
- **Attractive UI**: Modern and responsive design with smooth animations
- **Data Persistence**: Tasks are saved in your browser's local storage
- **Task Status**: Visual indicators for completed, overdue, and upcoming tasks

## Technologies Used

- React with TypeScript
- React Bootstrap for UI components
- Font Awesome icons
- Moment.js for date handling
- use-sound for audio notifications
- Local Storage for data persistence

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Usage

1. **Adding a Task**:
   - Fill in the task details in the form (title, description, due date, priority)
   - Click "Add Task"

2. **Managing Tasks**:
   - Mark tasks as complete by clicking the check icon
   - Edit tasks by clicking the edit icon
   - Delete tasks by clicking the trash icon

3. **Notifications**:
   - You'll receive sound notifications when tasks are due
   - Visual indicators show task status (completed, overdue, due soon)

## Customization

You can customize the app by modifying the CSS files:

- `src/index.css` - Main styling for the app
- `src/App.css` - Additional animations and responsive adjustments

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
