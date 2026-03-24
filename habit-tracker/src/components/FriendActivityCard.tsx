type Activity = {
  friendName?: string;
  action?: string;
};

const FriendActivityCard = ({ activity }: { activity?: Activity }) => {
  return (
    <div className="friend-activity-card">
      <strong>{activity?.friendName || "Friend"}</strong> {activity?.action || "did something"}
    </div>
  );
};

export default FriendActivityCard;
