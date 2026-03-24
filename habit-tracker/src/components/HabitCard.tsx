type Habit = {
  name?: string;
  description?: string;
};

const HabitCard = ({ habit }: { habit?: Habit }) => {
  return (
    <div className="habit-card">
      <h3>{habit?.name || "Habit Name"}</h3>
      <p>{habit?.description || "Habit description"}</p>
    </div>
  );
};

export default HabitCard;
