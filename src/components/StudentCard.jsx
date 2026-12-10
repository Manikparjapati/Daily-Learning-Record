const StudentCard = ({name = "John", course = "ABC"}) => {
  return (
    <>
      <p>Name: {name}</p>
      <p>Course: {course}</p>
    </>
  );
};

export default StudentCard;
