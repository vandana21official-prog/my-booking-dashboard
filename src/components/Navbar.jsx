import {
    Search,
    Bell,
    ChevronDown
} from "lucide-react";
import profileImage from "../assets/image 1.png";
import "../styles/Navbar.css";
function Navbar({ search, setSearch }){
    return(
        <header className="navbar">
            <div className="navbar-welcome">
                <h2>My Booking<span>+</span></h2>
                <p>Manage your events and unforgettable moments.</p>
            </div>
            <div className="navbar-actions">
                <div className="navbar-search">
                    <Search size={19}/>
                    <input
                        type="search"
                        placeholder="Search events"
                        aria-label="Search events"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <button className="notification-btn" aria-label="Notifications">
                    <Bell size={20}/>
                    <span className="notification-dot">
                    </span>
                </button>
                <div className="navbar-profile">
                    <img src={profileImage} alt="User profile"/>
                    <div className="profile-info">
                        <h4>vandana</h4>
                        <p>Event Explorer</p>
                    </div>
                    <ChevronDown size={18}/>
                </div>
            </div>
        </header>
    );
}
export default Navbar;
