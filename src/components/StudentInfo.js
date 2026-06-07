import React from 'react';

function StudentInfo({ studentInfo, setStudentInfo }) {
  const handleChange = (e) => {
    setStudentInfo({ ...studentInfo, [e.target.name]: e.target.value });
  };

  return (
    <div className="card profile-card">
      <h2 className="card-title">Edit Profile</h2>
      <div className="profile-form">
        <div className="form-group">
          <label className="label">Full Name</label>
          <input
            type="text"
            name="name"
            value={studentInfo.name}
            onChange={handleChange}
            placeholder="e.g. Kaushlendra Pratap"
            className="input"
          />
        </div>
        <div className="form-group">
          <label className="label">Year</label>
          <select
            name="year"
            value={studentInfo.year}
            onChange={handleChange}
            className="input"
          >
            <option value="">Select Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>
        </div>
        <div className="form-group">
          <label className="label">Semester</label>
          <select
            name="semester"
            value={studentInfo.semester}
            onChange={handleChange}
            className="input"
          >
            <option value="">Select Semester</option>
            <option value="Semester 1">Semester 1</option>
            <option value="Semester 2">Semester 2</option>
            <option value="Semester 3">Semester 3</option>
            <option value="Semester 4">Semester 4</option>
            <option value="Semester 5">Semester 5</option>
            <option value="Semester 6">Semester 6</option>
            <option value="Semester 7">Semester 7</option>
            <option value="Semester 8">Semester 8</option>
          </select>
        </div>
        <div className="form-group">
          <label className="label">Branch</label>
          <input
            type="text"
            name="branch"
            value={studentInfo.branch}
            onChange={handleChange}
            placeholder="e.g. CS & IT"
            className="input"
          />
        </div>
      </div>
    </div>
  );
}

export default StudentInfo;