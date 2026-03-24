type Badge = {
  title?: string;
  description?: string;
};

const BadgeCard = ({ badge }: { badge?: Badge }) => {
  return (
    <div className="badge-card">
      <h4>{badge?.title || "Badge Title"}</h4>
      <p>{badge?.description || "Badge description"}</p>
    </div>
  );
};

export default BadgeCard;
