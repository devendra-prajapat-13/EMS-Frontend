import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useHistory } from "react-router";
import { NavLink, useLocation } from "react-router-dom";
import { dLogout } from "../http";
import { setAuth } from "../store/auth-slice";

const getPageTitle = (pathname) => {
    const routes = [
        { pattern: /^\/home$/, title: 'Dashboard' },
        { pattern: /^\/employees$/, title: 'Employees' },
        { pattern: /^\/leaders$/, title: 'Leaders' },
        { pattern: /^\/admins$/, title: 'Admins' },
        { pattern: /^\/teams$/, title: 'Teams' },
        { pattern: /^\/adduser$/, title: 'Add User' },
        { pattern: /^\/addteam$/, title: 'Add Team' },
        { pattern: /^\/attendance$/, title: 'Attendance' },
        { pattern: /^\/leaves$/, title: 'Leaves' },
        { pattern: /^\/assignSalary$/, title: 'Assign Salary' },
        { pattern: /^\/salaries$/, title: 'Salaries' },
        { pattern: /^\/payroll$/, title: 'Payroll' },
        { pattern: /^\/members$/, title: 'Members' },
        { pattern: /^\/leader\/leaves$/, title: 'Team Leaves' },
        { pattern: /^\/leave\/.+$/, title: 'Leave Detail' },
        { pattern: /^\/leader\/leave\/.+$/, title: 'Leave Detail' },
        { pattern: /^\/employee\/.+$/, title: 'Employee Detail' },
        { pattern: /^\/leader\/.+$/, title: 'Leader Detail' },
        { pattern: /^\/admin\/.+$/, title: 'Admin Detail' },
        { pattern: /^\/team\/.+$/, title: 'Team Detail' },
        { pattern: /^\/edituser\/.+$/, title: 'Edit User' },
        { pattern: /^\/editteam\/.+$/, title: 'Edit Team' },
        { pattern: /^\/salary\/.+$/, title: 'Salary Detail' },
        { pattern: /^\/dashboardEmployee$/, title: 'Dashboard' },
        { pattern: /^\/userTeams$/, title: 'Teams' },
        { pattern: /^\/userAttendance$/, title: 'Attendance' },
        { pattern: /^\/applyforleave$/, title: 'Apply Leave' },
        { pattern: /^\/applyforwfh$/, title: 'Apply WFH' },
        { pattern: /^\/userSalary$/, title: 'Salary' },
        { pattern: /^\/userLeaveApplications$/, title: 'Leave Applications' },
    ];

    const match = routes.find((route) => route.pattern.test(pathname));
    return match ? match.title : 'Dashboard';
}

const Navigation = () =>
{
    const {name,image} = useSelector((state)=>state.authSlice.user);
    const dispatch = useDispatch();
    const history = useHistory();
    const { pathname } = useLocation();
    const pageTitle = getPageTitle(pathname);

    const toggleSidebar = () =>
    {
        const body = document.body;
        body.classList.remove('search-show', 'search-gone');

        if(window.innerWidth <= 1024)
        {
            if(body.classList.contains('sidebar-show'))
            {
                body.classList.remove('sidebar-show');
                body.classList.add('sidebar-gone');
            }
            else
            {
                body.classList.remove('sidebar-gone');
                body.classList.add('sidebar-show');
            }
            return;
        }

        body.classList.toggle('sidebar-mini');
    }

    const logout = async () =>
    {
        await dLogout();
        dispatch(setAuth(null))
        return history.push('/login');
    }

    return(
        <>

        <div className="navbar-bg"></div>
            <nav className="navbar navbar-expand-lg main-navbar">
                <div className="form-inline mr-auto navbar-left-content">
                <ul className="navbar-nav mr-3">
                    <li>
                        <button type="button" id='sidebarCollapse' onClick={toggleSidebar} className="nav-link nav-link-lg navbar-icon-button" aria-label="Toggle sidebar">
                            <i className="fas fa-bars"></i>
                        </button>
                    </li>
                </ul>
                <div className="navbar-page-context">
                    <div className="navbar-page-title">{pageTitle}</div>
                    <div className="navbar-page-breadcrumb">Dashboard / {pageTitle}</div>
                </div>
                </div>
                <ul className="navbar-nav navbar-right">
                <li className="dropdown dropdown-list-toggle"><a href='#' data-toggle="dropdown" className="nav-link notification-toggle nav-link-lg beep"><i className="far fa-bell"></i></a>
                    <div className="dropdown-menu dropdown-list dropdown-menu-right">
                    <div className="dropdown-header">Notifications
                        <div className="float-right">
                        <NavLink to='/'>Mark All As Read</NavLink>
                        </div>
                    </div>
                    <div className="dropdown-list-content dropdown-list-icons">
                        <NavLink to='/' className="dropdown-item dropdown-item-unread">
                        <div className="dropdown-item-icon bg-primary text-white">
                            <i className="fas fa-code"></i>
                        </div>
                        <div className="dropdown-item-desc">
                            Template update is available now!
                            <div className="time text-primary">2 Min Ago</div>
                        </div>
                        </NavLink>
                        <NavLink to='/' className="dropdown-item">
                        <div className="dropdown-item-icon bg-info text-white">
                            <i className="far fa-user"></i>
                        </div>
                        <div className="dropdown-item-desc">
                            <b>You</b> and <b>Dedik Sugiharto</b> are now friends
                            <div className="time">10 Hours Ago</div>
                        </div>
                        </NavLink>
                        <NavLink to='/' className="dropdown-item">
                        <div className="dropdown-item-icon bg-success text-white">
                            <i className="fas fa-check"></i>
                        </div>
                        <div className="dropdown-item-desc">
                            <b>Kusnaedi</b> has moved task <b>Fix bug header</b> to <b>Done</b>
                            <div className="time">12 Hours Ago</div>
                        </div>
                        </NavLink>
                        <NavLink to='/' className="dropdown-item">
                        <div className="dropdown-item-icon bg-danger text-white">
                            <i className="fas fa-exclamation-triangle"></i>
                        </div>
                        <div className="dropdown-item-desc">
                            Low disk space. Let's clean it!
                            <div className="time">17 Hours Ago</div>
                        </div>
                        </NavLink>
                        <NavLink to='/' className="dropdown-item">
                        <div className="dropdown-item-icon bg-info text-white">
                            <i className="fas fa-bell"></i>
                        </div>
                        <div className="dropdown-item-desc">
                            Welcome to Stisla template!
                            <div className="time">Yesterday</div>
                        </div>
                        </NavLink>
                    </div>
                    <div className="dropdown-footer text-center">
                        <NavLink to='/'>View All <i className="fas fa-chevron-right"></i></NavLink>
                    </div>
                    </div>
                </li>
                <li className="dropdown"><a href='#' data-toggle="dropdown" className="nav-link dropdown-toggle nav-link-lg nav-link-user">
                    <img alt="image" src={image} className="rounded-circle mr-1"/>
                    <div className="d-sm-none d-lg-inline-block">Hi, {name}</div></a>
                    <div className="dropdown-menu dropdown-menu-right">
                    <div className="dropdown-title">Logged in 5 min ago</div>
                    <NavLink to="features-profile.html" className="dropdown-item has-icon">
                        <i className="far fa-user"></i> Profile
                    </NavLink>
                    <NavLink to="features-activities.html" className="dropdown-item has-icon">
                        <i className="fas fa-bolt"></i> Activities
                    </NavLink>
                    <NavLink to="features-settings.html" className="dropdown-item has-icon">
                        <i className="fas fa-cog"></i> Settings
                    </NavLink>
                    <div className="dropdown-divider"></div>
                    <NavLink to='/' onClick={logout} className="dropdown-item has-icon text-danger">
                        <i className="fas fa-sign-out-alt"></i> Logout
                    </NavLink>
                    </div>
                </li>
                </ul>
            </nav>
        </>
    )
}

export default Navigation;
