import React from 'react';

function StatsCards({ subjects }) {
  const total = subjects.length;

  const average = total > 0
    ? (subjects.reduce((sum, s) => sum + s.marks, 0) / total).toFixed(1)
    : 0;

  const cgpa = total > 0
    ? (average / 9.5).toFixed(2)
    : 0;

  const getGrade = (avg) => {
    if (avg >= 90) return 'A+';
    if (avg >= 80) return 'A';
    if (avg >= 70) return 'B';
    if (avg >= 60) return 'C';
    if (avg >= 50) return 'D';
    return 'F';
  };

  const best = total > 0
    ? subjects.reduce((a, b) => a.marks > b.marks ? a : b)
    : null;

  const worst = total > 0
    ? subjects.reduce((a, b) => a.marks < b.marks ? a : b)
    : null;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <p className="stat-label">Overall %</p>
        <p className="stat-value">{average}%</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">CGPA</p>
        <p className="stat-value">{cgpa}</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">Grade</p>
        <p className="stat-value grade">{getGrade(average)}</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">Subjects</p>
        <p className="stat-value">{total}</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">Best Subject</p>
        <p className="stat-value best">{best ? best.name : '—'}</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">Needs Work</p>
        <p className="stat-value worst">{worst ? worst.name : '—'}</p>
      </div>
    </div>
  );
}

export default StatsCards;