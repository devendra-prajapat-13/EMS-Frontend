import axios from 'axios';
import { toast } from 'react-toastify';

const api = axios.create({
    baseURL: `${process.env.REACT_APP_BASE_URL}/api`,
    withCredentials: true
})

// 'http://localhost:5500/api'

//Auth
export const doLogin = data => api.post('/auth/login', data);
export const forgotPassword = data => api.post('/auth/forgot', data);
export const resetPassword = data => api.patch('/auth/reset', data);
export const dLogout = () => api.get('/auth/logout');
export const getTodayWorkSummary = () => api.get('/auth/work-session/today');

//Admin
export const getCounts = () => api.get('/admin/counts');
export const getEmployees = () => api.get('/admin/employees');
export const getLeaders = () => api.get('/admin/leaders');
export const getFreeLeaders = () => api.get('/admin/leaders/free');
export const getAdmins = () => api.get('/admin/admins');
export const getTeams = () => api.get('/admin/teams');

export const getTeamMembers = data => api.get(`/admin/team/${data}/members`);
export const addUser = data => api.post('/admin/user', data);
export const updateUser = (id, data) => api.patch(`/admin/user/${id}`, data);
export const deleteUser = id => api.delete(`/admin/user/${id}`);
export const addTeam = data => api.post('/admin/team', data);
export const updateTeam = (id, data) => api.post(`/admin/team/${id}`, data);
export const deleteTeam = id => api.delete(`/admin/team/${id}`);
export const getEmployee = data => api.get(`/admin/employee/${data}`);
export const getLeader = data => api.get(`/admin/leader/${data}`);
export const getFreeEmployees = () => api.get('/admin/employees/free');
export const getTeam = data => api.get(`/admin/team/${data}`);
export const removeMember = data => api.patch('/admin/team/member/remove', data);
export const addMember = data => api.patch('/admin/team/member/add', data);
export const removeLeader = data => api.patch('/admin/team/leader/remove', data);
export const addLeader = data => api.patch('/admin/team/leader/add', data);
export const getUser = data => api.get(`/admin/user/${data}`);
export const getAttendance = data => api.post('admin/view-employee-attendance', data);
export const viewLeaves = data => api.post('admin/view-leave-applications', data);
export const updateLeave = (id, data) => api.post(`admin/update-leave/${id}`, data);
export const assignSalary = data => api.post('admin/assign-employee-salary', data);
export const updateSalary = data => api.post('admin/update-employee-salary', data);
export const viewAllSalaries = data => api.post('admin/view-all-salary', data);
export const getPayrollSummary = data => api.post('admin/payroll-summary', data);
export const generatePayroll = data => api.post('admin/generate-payroll', data);
export const markPayrollPaid = data => api.post('admin/payroll/mark-paid', data);
export const getAdminPayrollHistory = data => api.post('admin/payroll-history', data);
export const getAdminPayrollSlip = id => api.get(`/admin/payroll-slip/${id}`);
export const addHoliday = data => api.post('/holidays', data);
export const getHolidays = params => api.get('/holidays', { params });
export const getHoliday = id => api.get(`/holidays/${id}`);
export const updateHoliday = (id, data) => api.put(`/holidays/${id}`, data);
export const deleteHoliday = id => api.delete(`/holidays/${id}`);

//Leader
export const getMembers_Leader = () => api.get('/leader/team/members');
export const getTeam_Leader = () => api.get('/leader/team/');
export const getTeamLeaves_Leader = () => api.get('/leader/team/leave-applications');
export const updateLeave_Leader = (id, data) => api.patch(`/leader/update-leave/${id}`, data);

// Employee
export const getEmployeeTeam = data => api.get(`/employee/team/${data}`);
export const getEmployeeTeamMembers = data => api.get(`/employee/team/${data}/members`);
export const markEmployeeAttendance = data => api.post('/employee/mark-employee-attendance', data);
export const viewEmployeeAttendance = data => api.post('/employee/view-employee-attendance', data);
export const applyforleave = data => api.post('/employee/apply-leave-application', data);
export const viewLeaveApplications = data => api.post('/employee/view-leave-applications', data);
export const viewEmployeeSalary = data => api.post('employee/view-salary', data);
export const getEmployeePayrollHistory = data => api.post('employee/payroll-history', data);
export const getEmployeePayrollBreakdown = data => api.post('employee/payroll-breakdown', data);
export const getEmployeePayrollSlip = id => api.get(`/employee/payroll-slip/${id}`);

api.interceptors.response.use((response) => {
    console.log("All Cookies", document.cookie);
    return response.data;
}, (error) => {
    console.log(error);
    return error.response.data
})

export default api;

