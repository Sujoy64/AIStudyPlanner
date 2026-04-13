import { useState } from "react";
import Subjectform from "./Subjectform";
import { generatePlan } from "../utils/scheduler";

const Home = () => {
  const [subjects, setSubjects] = useState([]);
  const [plan, setPlan] = useState([]);
  const [daysLeft, setDaysLeft] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState("");

  const handleGenerate = () => {
    const newPlan = generatePlan(
      subjects,
      Number(daysLeft),
      Number(hoursPerDay),
    );
    setPlan(newPlan);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold">Welcome, Sujoy 👋</h2>
      <p className="mt-2 text-gray-600">Get started with your study plan!</p>

      {/* Add Subject */}
      <Subjectform setSubjects={setSubjects} />

      {/* Subject List */}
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

      {/* Inputs */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <input
          type="number"
          value={daysLeft}
          onChange={(e) => setDaysLeft(e.target.value)}
          className="border p-2"
          placeholder="Days Left"
        />

        <input
          type="number"
          value={hoursPerDay}
          onChange={(e) => setHoursPerDay(e.target.value)}
          className="border p-2"
          placeholder="Hours per Day"
        />
      </div>

      {/* Button */}
      <div className="flex justify-center align-middle">
        <button
          onClick={handleGenerate}
          className="bg-[#1F6F5F] text-white py-2 px-4 rounded  mt-4 hover:bg-[#6FCF97]"
        >
          Generate Plan
        </button>
      </div>

      {/* Plan Display */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold">Study Plan:</h3>

        {plan.length === 0 ? (
          <p className="text-gray-500">No plan generated yet</p>
        ) : (
          <div className="space-y-2 mt-2">
            {plan.map((item, index) => (
              <div key={index} className="bg-green-100 p-2 rounded">
                {item.name} → {item.hoursPerDay} hrs/day
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
