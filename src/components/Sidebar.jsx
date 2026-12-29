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
function Sidebar(){
    return(
        <aside className="sidebar">
            <div className="sidebar-logo">
                <CalendarDays size={30}/>
                <h2>Event<span>.</span></h2>
            </div>
            <p className ="menu-heading">MENU</p>
            <nav className="sidebar-menu">
                <a href="#" className="menu-item">
                    <LayoutDashboard size={20}/>
                    <span>Dashboard</span>
                </a>
                <a href="#" className="menu-item active">
                    <Ticket size={20}/>
                    <span>My Events</span>
                </a>
                <a href="#" className="menu-item">
                    <Compass size={20}/>
                    <span>Explore Events</span>
                </a>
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
