import { NavLink } from "react-router-dom";
import plus from '../assets/plus.svg';
import dashboard from '../assets/dashboard.svg';
import friends from '../assets/friends.svg';
import analytics from '../assets/analytics.svg';
import profile from '../assets/profile.svg';
const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <button className="habit-button"><img className="icon" src={plus} alt="Plus" />New Habit</button>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
         <img className="icon" src={dashboard} alt="Plus" /> Dashboard
        </NavLink>
        <NavLink to="/feed" className={({ isActive }) => (isActive ? 'active' : '')}>
         <img className="icon" src={friends} alt="Plus" /> Friends
        </NavLink>
        <NavLink to="/badges" className={({ isActive }) => (isActive ? 'active' : '')}>
         <img className="icon" src={analytics} alt="Plus" /> Analytics
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active' : '')}>
          <img className="icon" src={profile} alt="Plus" /> Profile
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-btn">Settings</button>
        <button className="sidebar-btn">Logout</button>
      </div>
    </aside>
  );
};

export default Sidebar;
