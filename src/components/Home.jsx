import { useState, useEffect } from "react";
import Subjectform from "./Subjectform";
import { generatePlan } from "../utils/scheduler";

const Home = () => {
  // 🔥 Load from localStorage
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem("subjects");
    return saved ? JSON.parse(saved) : [];
  });

  const [plan, setPlan] = useState(() => {
    const saved = localStorage.getItem("plan");
    return saved ? JSON.parse(saved) : [];
  });

  const [daysLeft, setDaysLeft] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState("");

  // 💾 Save to localStorage
  useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem("plan", JSON.stringify(plan));
  }, [plan]);

  // 🧠 Generate plan
  const handleGenerate = () => {
    if (!subjects.length || !daysLeft || !hoursPerDay) return;

    const newPlan = generatePlan(
      subjects,
      Number(daysLeft),
      Number(hoursPerDay),
    );

    setPlan(newPlan);
  };

  // ✅ Toggle completion
  const toggleComplete = (index) => {
    setPlan((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  // 📊 Progress calculation
  const completedCount = plan.filter((item) => item.completed).length;
  const total = plan.length;
  const progress = total ? Math.round((completedCount / total) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#eeeeee] p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="bg-white p-4 rounded shadow mb-4">
          <h2 className="text-2xl font-semibold">Study Planner 📚</h2>
          <p className="text-gray-600 mt-1">
            Smart planning based on your strengths & weaknesses
          </p>
        </div>

        {/* Add Subject */}
        <Subjectform setSubjects={setSubjects} />

        {/* Subject List */}
        {subjects.length === 0 ? (
          <p className="text-gray-500 mt-4">No subjects added yet</p>
        ) : (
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
        )}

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

        {/* Progress */}
        <div className="mt-6 bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold mb-2">Progress</h3>

          <p className="text-gray-600 mb-2">
            {completedCount} / {total} completed ({progress}%)
          </p>

          <div className="w-full bg-gray-200 rounded h-3">
            <div
              className="bg-[#6FCF97] h-3 rounded transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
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
                    <div>
                      <span
                        className={`font-medium ${
                          item.completed ? "line-through text-gray-400" : ""
                        }`}
                      >
                        {item.name}
                      </span>

                      <p className="text-sm text-gray-500">
                        {item.hoursPerDay} hrs/day
                      </p>
                    </div>

                    <button
                      onClick={() => toggleComplete(index)}
                      className={`px-3 py-1 rounded text-white ${
                        item.completed ? "bg-gray-400" : "bg-green-600"
                      }`}
                    >
                      {item.completed ? "Done" : "Mark Done"}
                    </button>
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
