import React from "react";
import student from "../data/student";

function StudentCard() {
  return (
    <div className="flex flex-wrap justify-center gap-6 px-4">
      {student.map((item, index) => (
        <div
          key={index}
          className="w-80 rounded-2xl border border-sky-700 bg-orange-500 p-6 text-white shadow-lg transition duration-300 hover:bg-red-500 cursor-pointer"
        >
          <h3 className="font-semibold">Student Name : {item.student_name}</h3>
          <h3>Course: {item.course}</h3>
          <h3>Email: {item.email}</h3>
          <h3>Mobile : {item.mob}</h3>
        </div>
      ))}
    </div>
  );
}

export default StudentCard;
