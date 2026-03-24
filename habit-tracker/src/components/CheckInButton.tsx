const CheckInButton = ({ onCheckIn }: { onCheckIn?: () => void }) => {
  return (
    <button type="button" onClick={onCheckIn}>
      Check In
    </button>
  );
};

export default CheckInButton;
