import {
    LayoutDashboard,
    Ticket,
    Compass,
    Heart,
    Settings,
    HelpCircle,
    LogOut,
    CalendarDays

} from "lucide-react";
import "../styles/Sidebar.css";
function Sidebar({ exploring, onViewChange }){
    return(
        <aside className="sidebar">
            <div className="sidebar-logo">
                <CalendarDays size={30}/>
                <h2>Event<span>.</span></h2>
            </div>
            <p className ="menu-heading">MENU</p>
            <nav className="sidebar-menu">
                <a href="#" className="menu-item" onClick={() => onViewChange(false)}>
                    <LayoutDashboard size={20}/>
                    <span>Dashboard</span>
                </a>
                <button
                    type="button"
                    className={exploring ? "menu-item" : "menu-item active"}
                    aria-pressed={!exploring}
                    onClick={() => onViewChange(false)}
                >
                    <Ticket size={20}/>
                    <span>My Events</span>
                </button>
                <button
                    type="button"
                    className={exploring ? "menu-item active" : "menu-item"}
                    aria-pressed={exploring}
                    onClick={() => onViewChange(true)}
                >
                    <Compass size={20}/>
                    <span>Explore Events</span>
                </button>
                <a href="#" className="menu-item">
                    <Heart size={20}/>
                    <span>Wishlist</span>
                </a>
            </nav>
            <p className="menu-heading">PREFERENCES</p>
            <nav className="sidebar-menu">
                <a href="#" className="menu-item">
                    <Settings size={20}/>
                    <span>Settings</span>

                </a>
                <a href="#" className="menu-item">
                    <HelpCircle size={20}/>
                    <span>Help center</span>
                </a>
            </nav>
            <div className="sidebar-bottom">
                <LogOut size={20}/>
                <span>LogOut</span>
            </div>
        </aside>
    );
}
export default Sidebar;
