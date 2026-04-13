import { useState } from "react";

const SubjectForm = ({ setSubjects }) => {
  const [name, setName] = useState("");
  const [difficulty, setDifficulty] = useState();
  const [weakness, setWeakness] = useState();

  const handleSubmit = () => {
    if (!name) return;

    const newSubject = {
      name,
      difficulty: Number(difficulty),
      weakness: Number(weakness),
    };

    setSubjects((prev) => [...prev, newSubject]);

    setName("");
    setDifficulty("");
    setWeakness("");
  };

  return (
    <div className="bg-white p-4 rounded shadow mt-6">
      <h2 className="text-xl font-semibold mb-4">Add a Subject</h2>

      <input
        className="border p-2 w-full mb-3"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Subject Name"
        type="text"
      />

      <div className="grid grid-cols-2 gap-3">
        <input
          className="border p-2 w-full"
          min={1}
          max={5}
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          type="number"
          placeholder="Difficulty"
        />

        <input
          className="border p-2 w-full"
          min={1}
          max={5}
          value={weakness}
          onChange={(e) => setWeakness(e.target.value)}
          type="number"
          placeholder="Weakness"
        />
      </div>

      <button
        onClick={handleSubmit}
        className="bg-[#1F6F5F] text-white p-2 rounded w-full mt-4 hover:bg-[#6FCF97]"
      >
        Add Subject
      </button>
    </div>
  );
};

export default SubjectForm;
