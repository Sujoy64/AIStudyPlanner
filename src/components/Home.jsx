import { useState } from "react";
import Subjectform from "./Subjectform";

const Home = () => {
  const [subjects, setSubjects] = useState([]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold">Welcome, Sujoy 👋</h2>
      <p className="mt-2 text-gray-600">Get started with your study plan!</p>

      <Subjectform setSubjects={setSubjects} />

      <div className="mt-6">
        <h3 className="text-lg font-semibold">Subjects:</h3>

        {subjects.length === 0 ? (
          <p className="text-gray-500">No subjects added yet</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {subjects.map((sub, index) => (
              <li key={index} className="bg-gray-100 p-2 rounded">
                {sub.name} | Difficulty: {sub.difficulty} | Weakness:{" "}
                {sub.weakness}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Home;
