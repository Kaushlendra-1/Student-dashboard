import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';

function App() {
  const [studentInfo, setStudentInfo] = useState(() => {
    const saved = localStorage.getItem('studentInfo');
    return saved ? JSON.parse(saved) : {
      name: '',
      year: '',
      semester: ''
    };
  });

  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('subjects');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('studentInfo', JSON.stringify(studentInfo));
  }, [studentInfo]);

  useEffect(() => {
    localStorage.setItem('subjects', JSON.stringify(subjects));
  }, [subjects]);

  const addSubject = (subject) => {
    setSubjects([...subjects, subject]);
  };

  const deleteSubject = (index) => {
    const updated = subjects.filter((_, i) => i !== index);
    setSubjects(updated);
  };

  return (
    <div className="App">
      <Dashboard
        studentInfo={studentInfo}
        setStudentInfo={setStudentInfo}
        subjects={subjects}
        addSubject={addSubject}
        deleteSubject={deleteSubject}
      />
    </div>
  );
}

export default App;