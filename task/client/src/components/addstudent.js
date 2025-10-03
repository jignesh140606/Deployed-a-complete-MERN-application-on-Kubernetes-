import React, { useState } from 'react';
import axios from 'axios';

const AddStudent = () => {
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    const newStudent = { name, rollNumber };
    try {
     await axios.post('http://localhost:30200/api/students', newStudent);
      alert('Student Added!');
      window.location.reload();
      setName('');
      setRollNumber('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <h3>Enter Student</h3>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Roll Number"
        value={rollNumber}
        onChange={(e) => setRollNumber(e.target.value)}
        required
      />
      <button type="submit">Add Student</button>
    </form>
  );
};

export default AddStudent;