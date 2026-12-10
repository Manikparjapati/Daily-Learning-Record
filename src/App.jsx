import { useState } from "react";

const App = () => {
  const [student, setStudent] = useState({
    name: "Manik Parjapati",
    age: 20,
    course: "React Development",
  });

  return (
    <>
      <h1>Name: {student.name} </h1>
      <h1>Age: {student.age} </h1>
      <h1>Course: {student.course} </h1>
      <button
        onClick={() =>
          setStudent({
            ...student,
            course: "Advanced React",
          })
        }
      >
        Update Course
      </button>
      <button
        onClick={() =>
          setStudent({
            ...student,
            age: student.age + 1,
          })
        }
      >
        Update Age
      </button>
      <button
        onClick={() =>
          setStudent({
            ...student,
            name: "Rahul",
          })
        }
      >
        Update Name
      </button>
    </>
  );
};
export default App;
