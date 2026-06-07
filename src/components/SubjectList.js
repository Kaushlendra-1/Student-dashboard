import React from 'react';

function SubjectList({ subjects, deleteSubject }) {
  const getBarColor = (marks) => {
    if (marks >= 80) return '#1D9E75';
    if (marks >= 60) return '#378ADD';
    if (marks >= 40) return '#EF9F27';
    return '#E24B4A';
  };

  return (
    <div className="card">
      <h2 className="card-title">Subject-wise Marks</h2>
      {subjects.length === 0 ? (
        <p className="empty">No subjects added yet. Add one on the left!</p>
      ) : (
        <div className="subject-list">
          {subjects.map((subject, index) => (
            <div key={index} className="subject-item">
              <div className="subject-header">
                <span className="subject-name">{subject.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className="subject-marks">
                    {subject.obtained}/{subject.total} ({subject.marks}%)
                  </span>
                  <button
                    className="btn-delete"
                    onClick={() => deleteSubject(index)}
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${subject.marks}%`,
                    background: getBarColor(subject.marks)
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SubjectList;