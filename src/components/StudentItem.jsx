function StudentItem({ student, onDelete }) {
  const status = student.marks >= 50 ? "Passed" : "Failed";

  return (
    <div className="card">
      <div>
        <h3>{student.name}</h3>
        <p>Marks: {student.marks}</p>
        <p>Status: {status}</p>
      </div>

      <button
        className="delete-btn"
        onClick={() => onDelete(student.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default StudentItem;