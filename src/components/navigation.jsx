import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useHistory } from "react-router";
import { useLocation, Link } from "react-router-dom";
import { dLogout, getTodayWorkSummary } from "../http";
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
        { pattern: /^\/holidays$/, title: 'Holiday Management' },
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
        { pattern: /^\/salary-slip\/.+$/, title: 'Salary Slip' },
        { pattern: /^\/dashboardEmployee$/, title: 'Dashboard' },
        { pattern: /^\/userTeams$/, title: 'Teams' },
        { pattern: /^\/userAttendance$/, title: 'Attendance' },
        { pattern: /^\/applyforleave$/, title: 'Apply Leave' },
        { pattern: /^\/applyforwfh$/, title: 'Apply WFH' },
        { pattern: /^\/userSalary$/, title: 'Salary' },
        { pattern: /^\/holidayCalendar$/, title: 'Holiday Calendar' },
        { pattern: /^\/userLeaveApplications$/, title: 'Leave Applications' },
    ];

    const match = routes.find((route) => route.pattern.test(pathname));
    return match ? match.title : 'Dashboard';
}

const getLoginTimeText = (loginAt) => {
    if (!loginAt) return 'Logged in just now';

    const diffInMinutes = Math.floor((Date.now() - Number(loginAt)) / 60000);

    if (diffInMinutes < 1) return 'Logged in just now';
    if (diffInMinutes === 1) return 'Logged in 1 min ago';
    if (diffInMinutes < 60) return `Logged in ${diffInMinutes} min ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours === 1) return 'Logged in 1 hour ago';
    if (diffInHours < 24) return `Logged in ${diffInHours} hours ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return 'Logged in 1 day ago';
    return `Logged in ${diffInDays} days ago`;
}

const formatDuration = (minutes) => {
    const totalMinutes = Math.max(0, Number(minutes) || 0);
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    return `${hours}h ${mins}m`;
}

const canShowWorkingTime = (user) => user?.type === 'Employee' || user?.type === 'Leader';

const Navigation = () => {
    const { user, loginAt } = useSelector((state) => state.authSlice);
    const { name, image } = user || {};
    const [loginTimeText, setLoginTimeText] = useState(getLoginTimeText(loginAt));
    const dispatch = useDispatch();
    const history = useHistory();
    const { pathname } = useLocation();
    const pageTitle = getPageTitle(pathname);
    const [workSummary, setWorkSummary] = useState({ loginTime: loginAt, totalMinutes: 0 });

    useEffect(() => {
        setLoginTimeText(getLoginTimeText(loginAt));
        const timer = setInterval(() => {
            setLoginTimeText(getLoginTimeText(loginAt));
        }, 60000);

        return () => clearInterval(timer);
    }, [loginAt]);

    useEffect(() => {
        const loadWorkSummary = async () => {
            if (!canShowWorkingTime(user)) return;
            const res = await getTodayWorkSummary();
            if (res.success) setWorkSummary(res.data || {});
        };

        loadWorkSummary();
        const timer = setInterval(loadWorkSummary, 60000);
        return () => clearInterval(timer);
    }, [user]);

    const toggleSidebar = () => {
        const body = document.body;
        body.classList.remove('search-show', 'search-gone');

        if (window.innerWidth <= 1024) {
            if (body.classList.contains('sidebar-show')) {
                body.classList.remove('sidebar-show');
                body.classList.add('sidebar-gone');
            }
            else {
                body.classList.remove('sidebar-gone');
                body.classList.add('sidebar-show');
            }
            return;
        }

        body.classList.toggle('sidebar-mini');
    }

    const logout = async () => {
        await dLogout();
        localStorage.removeItem('loginAt');
        dispatch(setAuth(null))
        return history.push('/login');
    }

    return (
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
                    {canShowWorkingTime(user) && (
                        <li className="nav-item navbar-working-time">
                            <span className="navbar-working-time-label">Working Time</span>
                            <span className="navbar-working-time-value">{formatDuration(workSummary.totalMinutes)}</span>
                        </li>
                    )}
                    <li className="dropdown"><a href='#' data-toggle="dropdown" className="nav-link dropdown-toggle nav-link-lg nav-link-user">
                        <img alt="" src={image} className="rounded-circle mr-1" />
                        <div className="d-sm-none d-lg-inline-block">Hi, {name}</div></a>
                        <div className="dropdown-menu dropdown-menu-right">
                            <div className="dropdown-title navbar-login-title">{loginTimeText}</div>
                            <Link to={`/admin/${user.id}`} className="dropdown-item has-icon">
                                <i className="far fa-user"></i> Profile
                            </Link>
                            <Link to='/home' onClick={logout} className="dropdown-item has-icon text-danger">
                                <i className="fas fa-sign-out-alt"></i> Logout
                            </Link>
                        </div>
                    </li>
                </ul>
            </nav>
        </>
    )
}

export default Navigation;
