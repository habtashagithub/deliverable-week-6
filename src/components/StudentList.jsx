import React, { Fragment } from "react";
import StudentItem from "./StudentItem";

function StudentList({ students, onDelete }) {
  if (students.length === 0) {
    return <p className="empty">No students available.</p>;
  }

  return (
    <Fragment>
      {students.map(student => (
        <StudentItem
          key={student.id}
          student={student}
          onDelete={onDelete}
        />
      ))}
    </Fragment>
  );
}

export default StudentList;