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
    <div className="min-h-screen bg-[#eeeeee] p-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white p-4 rounded shadow mb-4">
          <h2 className="text-2xl font-semibold">Study Planner 📚</h2>
          <p className="text-gray-600 mt-1">
            Smart planning based on your strengths & weaknesses
          </p>
        </div>

        {/* Add Subject */}
        <Subjectform setSubjects={setSubjects} />

        {/* Subject List */}
        <div className="grid gap-3 mt-2">
          {subjects.map((sub, index) => (
            <div
              key={index}
              className="bg-white shadow p-3 rounded-lg flex justify-between items-center"
            >
              <span className="font-medium">{sub.name}</span>

              <span className="text-sm text-gray-500">
                D: {sub.difficulty} | W: {sub.weakness}
              </span>
            </div>
          ))}
        </div>

        {/* Inputs */}
        <div className="mt-6 bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold mb-3">Plan Settings</h3>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              value={daysLeft}
              onChange={(e) => setDaysLeft(e.target.value)}
              className="border p-2 rounded"
              placeholder="Days Left"
            />

            <input
              type="number"
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(e.target.value)}
              className="border p-2 rounded"
              placeholder="Hours per Day"
            />
          </div>

          <button
            onClick={handleGenerate}
            className="bg-[#1F6F5F] text-white p-2 rounded w-full mt-4 hover:bg-[#6FCF97]"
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
            <div className="grid gap-3 mt-2">
              {plan.map((item, index) => (
                <div
                  key={index}
                  className="bg-green-50 border-l-4 border-green-500 p-3 rounded"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{item.name}</span>

                    <span className="text-green-700 font-semibold">
                      {item.hoursPerDay} hrs/day
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
