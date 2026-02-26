import React, { useState, useEffect, Fragment } from "react";
import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import Stats from "./components/Stats";

function App() {
  const [students, setStudents] = useState([]);
  const [filter, setFilter] = useState("all");

  // Lifecycle Hook
  useEffect(() => {
    console.log("App Mounted");
  }, []);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const filteredStudents = students.filter(student => {
    if (filter === "passed") return student.marks >= 50;
    if (filter === "failed") return student.marks < 50;
    return true;
  });

  return (
    <Fragment>
      <div className="container">
        <Header />
        <Stats total={students.length} />
        
        <div className="filter-buttons">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("passed")}>Passed</button>
          <button onClick={() => setFilter("failed")}>Failed</button>
        </div>

        <StudentForm onAdd={addStudent} />
        <StudentList
          students={filteredStudents}
          onDelete={deleteStudent}
        />
      </div>
    </Fragment>
  );
}

export default App;