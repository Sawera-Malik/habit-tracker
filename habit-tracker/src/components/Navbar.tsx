import activity from "../assets/activity.svg";
import bell from "../assets/bell.svg";
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span><img src={activity} style={{position: "relative", top: "4px"}}/></span>
        <h1>HabitHive</h1>
      </div>
     
      <div className="navbar-right">
        <button className="icon-btn" aria-label="Notifications">
          <img src={bell}/>
        </button>
        <hr  style={{ height: "30px" }}/>
        <div className="user-pill">
          <span className="user-name">Alex Rivera</span>
          <span className="user-badge">Level 12 Habit Master</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
