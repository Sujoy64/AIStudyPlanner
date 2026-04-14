export function generatePlan(subjects, daysLeft, hoursPerDay) {
  if (!subjects.length) return [];

  // total weight
  let totalWeight = subjects.reduce((sum, sub) => {
    return sum + sub.difficulty * sub.weakness;
  }, 0);

  // generate plan
  const plan = subjects.map((sub) => {
    const weight = (sub.difficulty * sub.weakness) / totalWeight;

    const totalHours = weight * daysLeft * hoursPerDay;
    const dailyHours = totalHours / daysLeft;

    return {
      name: sub.name,
      hoursPerDay: dailyHours.toFixed(2),
      completed : false,
    };
  });

  return plan;
}
