import React, { useState } from "react";

function StudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !marks) return;

    onAdd({
      name,
      marks: Number(marks)
    });

    setName("");
    setMarks("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Marks"
        type="number"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <button>Add Student</button>
    </form>
  );
}

export default StudentForm;