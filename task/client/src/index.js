import React from 'react';
import ReactDOM from 'react-dom/client';
import AddStudent from './components/addstudent';
import StudentList from './components/liststudent'; // Using your filename

const root = ReactDOM.createRoot(document.getElementById('root'));

// We can create a simple App component to hold everything
const App = () => {
  return (
    <div>
      <h1>Student Management System</h1>
      <AddStudent />
      <StudentList />
    </div>
  );
};

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);