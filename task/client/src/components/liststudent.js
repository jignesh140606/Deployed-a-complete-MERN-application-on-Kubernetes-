import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentList = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const getStudents = async () => {
      const res = await axios.get('http://localhost:30200/api/students');
      setStudents(res.data);
    };
    getStudents();
  }, []); // Refreshes whclearen students state changes

  return (
    <div>
      <h3>Student List</h3>
      <ul>
        {students.map((student) => (
          <li key={student._id}>
            {student.name} - {student.rollNumber}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;