import React, { useState } from 'react';

function SubjectForm({ addSubject }) {
  const [name, setName] = useState('');
  const [obtained, setObtained] = useState('');
  const [total, setTotal] = useState('');
  const [error, setError] = useState('');

  const handleAdd = () => {
    if (!name.trim()) {
      setError('Please enter a subject name.');
      return;
    }
    if (!obtained || obtained < 0) {
      setError('Please enter valid marks obtained.');
      return;
    }
    if (!total || total <= 0) {
      setError('Please enter valid total marks.');
      return;
    }
    if (Number(obtained) > Number(total)) {
      setError('Obtained marks cannot be more than total marks.');
      return;
    }

    const outOf100 = ((Number(obtained) / Number(total)) * 100).toFixed(1);

    addSubject({
      name: name.trim(),
      obtained: Number(obtained),
      total: Number(total),
      marks: Number(outOf100)
    });

    setName('');
    setObtained('');
    setTotal('');
    setError('');
  };

  return (
    <div className="card">
      <h2 className="card-title">Add Subject</h2>
      {error && <p className="error">{error}</p>}
      <div className="form-row">
        <input
          type="text"
          placeholder="Subject name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
        />
      </div>
      <div className="form-row" style={{ marginTop: '10px' }}>
        <input
          type="number"
          placeholder="Marks obtained"
          value={obtained}
          onChange={(e) => setObtained(e.target.value)}
          className="input"
          min="0"
        />
        <input
          type="number"
          placeholder="Total marks"
          value={total}
          onChange={(e) => setTotal(e.target.value)}
          className="input"
          min="1"
        />
        <button onClick={handleAdd} className="btn-primary">Add</button>
      </div>
    </div>
  );
}

export default SubjectForm;