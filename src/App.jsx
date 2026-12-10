import StudentCard from "./components/StudentCard";

const App = () => {
  const students = [
    { name: "Rahul Sharma", course: "React JS" },
    { name: "Priya Verma", course: "JavaScript" },
    { name: "Amit Kumar", course: "Node.js" },
  ];
  return (
    <>
     <h1>Students Details</h1>

      {students.map((student, index) => {
       return <div key={index}>
          <StudentCard name={student.name} course={student.course} />
        </div>;
      })}
    </>
  );
};
export default App;
