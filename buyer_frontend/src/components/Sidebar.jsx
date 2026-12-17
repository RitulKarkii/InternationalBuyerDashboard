import { NavLink } from "react-router-dom";

function Sidebar(){

    return(
        <aside className="border border-1 p-2" style={{width:'15%',height:'100vh',backgroundColor:'#101D38',color:'#FFFFFF'}}>
            <h6>
                BuyerConnect
                <p>Management System</p>
            </h6>
            <div className="border-top"></div>
            <p>Main Menu</p>

            <nav className="d-flex flex-column gap-4 align-items-center ">

                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `nav-item-hover border border-2 p-2 rounded-4 text-decoration-none text-white ${isActive ? "active" : ""}`
                        }
                        style={({ isActive }) => ({
                            width: '80%',
                            backgroundColor: isActive ? '#2563EB' : 'transparent',
                            display: 'block'
                        })}
                    >
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/allBuyer"
                        className={({ isActive }) =>
                            `nav-item-hover border border-2 p-2 rounded-4 text-decoration-none text-white ${isActive ? "active" : ""}`
                        }
                        style={({ isActive }) => ({
                            width: '80%',
                            backgroundColor: isActive ? '#2563EB' : 'transparent',
                            display: 'block'
                        })}
                    >
                        All Buyer
                    </NavLink>

                    <NavLink
                        to="/addBuyer"
                        className={({ isActive }) =>
                            `nav-item-hover border border-2 p-2 rounded-4 text-decoration-none text-white ${isActive ? "active" : ""}`
                        }
                        style={({ isActive }) => ({
                            width: '80%',
                            backgroundColor: isActive ? '#2563EB' : 'transparent',
                            display: 'block'
                        })}
                    >
                        Add Buyer
                    </NavLink>

                    <NavLink
                        to="/apiExport"
                        className={({ isActive }) =>
                            `nav-item-hover border border-2 p-2 rounded-4 text-decoration-none text-white ${isActive ? "active" : ""}`
                        }
                        style={({ isActive }) => ({
                            width: '80%',
                            backgroundColor: isActive ? '#2563EB' : 'transparent',
                            display: 'block'
                        })}
                    >
                        API Export
                    </NavLink>

                    <NavLink
                        to="/manualExport"
                        className={({ isActive }) =>
                            `nav-item-hover border border-2 p-2 rounded-4 text-decoration-none text-white ${isActive ? "active" : ""}`
                        }
                        style={({ isActive }) => ({
                            width: '80%',
                            backgroundColor: isActive ? '#2563EB' : 'transparent',
                            display: 'block'
                        })}
                    >
                        Manual Export
                    </NavLink>
                    <NavLink
                        to="/report"
                        className={({ isActive }) =>
                            `nav-item-hover border border-2 p-2 rounded-4 text-decoration-none text-white ${isActive ? "active" : ""}`
                        }
                        style={({ isActive }) => ({
                            width: '80%',
                            backgroundColor: isActive ? '#2563EB' : 'transparent',
                            display: 'block'
                        })}
                    >
                        Roport
                    </NavLink>

            </nav>
            <div className="border-top  mt-5"></div>
            {/* <div>
                <button className="nav-item-hover p-2 rounded-4 text-white mt-5" style={{width:'80%',backgroundColor:'#941F03'}}
                >Logout</button>
            </div> */}
        </aside>
    )
}

export default Sidebar;