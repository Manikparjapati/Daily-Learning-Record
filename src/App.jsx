const App = () => {
  const isEnrolled = true;
  const name = "Manik Parjapati";
  const course = "React Development";

  return (
    <>
      <>
        <h1>Student Profile</h1>
        <p>Name: {name}</p>
        <p>Course: {course}</p>
        <p>Enrolled: {isEnrolled ? "Successfully" : "Not Enrolled"}</p>
      </>
    </>
  );
};
export default App;
