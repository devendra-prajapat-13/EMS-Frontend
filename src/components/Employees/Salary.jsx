import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { getEmployeePayrollBreakdown, getEmployeePayrollHistory, viewEmployeeSalary } from '../../http';
import { toast } from "react-toastify";
import Loading from '../Loading';

const currency = (value) => `Rs. ${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

const Salary = () => {
  const routerHistory = useHistory();
  const {user} = useSelector(state => state.authSlice);
  const [salary, setSalary] = useState();
  const [history, setHistory] = useState([]);
  const [breakdown, setBreakdown] = useState();
  const currentDate = new Date();
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const years = Array.from({ length: currentDate.getFullYear() - 2020 + 1 }, (_, index) => 2020 + index);

  const fetchBreakdown = async (month = selectedMonth, year = selectedYear) => {
    const payrollBreakdown = await getEmployeePayrollBreakdown({
      employeeID: user.id,
      month,
      year
    });
    if(payrollBreakdown.success) setBreakdown(payrollBreakdown.data);
    else toast.error(payrollBreakdown.message || 'Failed to load salary breakdown');
  }

  useEffect(() => {
    const fetchData = async () => {
      const res = await viewEmployeeSalary({ employeeID: user.id });
      const { data } = res;
      if(data && data.length > 0) setSalary(data[0]);
      else toast.error(user.name + "'s Salary not found");

      const payrollHistory = await getEmployeePayrollHistory({ employeeID: user.id });
      if(payrollHistory.success) setHistory(payrollHistory.data || []);

      fetchBreakdown(currentDate.getMonth() + 1, currentDate.getFullYear());
    }
    fetchData();
  },[]);

  return (
    <>
    {
      salary?
      (<div className="main-content">
      <section className="section">
              <div className="card">
                <div className="card-header d-flex justify-content-between">
                  <h4>Updated Salary from {salary?.assignedDate}</h4>
                </div>
              </div>

              <div className="card">
                    <div className="card-body row">
                      <div className="col-md-3 ">
                          <img className='img-fluid img-thumbnail' src={user.image} alt="" />
                      </div>
                      <div className="col-md-9">
                         <table className='table'>
                              <tbody>
                                  <tr><th>Name</th><td>{user.name}</td></tr>
                                  <tr><th>Email</th><td>{user.email}</td></tr>
                                  <tr><th>Mobile</th><td>{user.mobile}</td></tr>
                                  <tr><th>Address</th><td>{user.address}</td></tr>
                                  <tr><th>Salary</th><td>{currency(salary?.salary)}</td></tr>
                                  <tr><th>Bonus</th><td>{currency(salary?.bonus)}</td></tr>
                                  <tr><th>Reason for Bonus</th><td>{salary?.reasonForBonus}</td></tr>
                              </tbody>
                          </table>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-header d-flex justify-content-between">
                      <h4>Salary Breakdown</h4>
                    </div>
                    <div className="card-body">
                      <div className="row mb-3">
                        <div className="col-md-3">
                          <select className="form-control" value={selectedMonth} onChange={(e) => setSelectedMonth(Number(e.target.value))}>
                            {months.map((month, index) => <option key={month} value={index + 1}>{month}</option>)}
                          </select>
                        </div>
                        <div className="col-md-3">
                          <select className="form-control" value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))}>
                            {years.map((year) => <option key={year} value={year}>{year}</option>)}
                          </select>
                        </div>
                        <div className="col-md-3">
                          <button className="btn btn-primary" onClick={() => fetchBreakdown()}>View Breakdown</button>
                        </div>
                      </div>
                      {breakdown ? (
                        <table className="table table-striped">
                          <tbody>
                            <tr><th>Monthly Salary</th><td>{currency(breakdown.monthlySalary)}</td><th>Month Days</th><td>{breakdown.totalDaysInMonth || breakdown.workingDays}</td></tr>
                            <tr><th>Present Days</th><td>{breakdown.presentDays}</td><th>WFH Days</th><td>{breakdown.wfhDays}</td></tr>
                            <tr><th>Leave Taken</th><td>{breakdown.leaveTaken}</td><th>Available Leave Before</th><td>{breakdown.availableLeaveBefore}</td></tr>
                            <tr><th>Paid Leave Used</th><td>{breakdown.paidLeaveUsed}</td><th>Remaining Leave Balance</th><td>{breakdown.remainingLeaveBalance ?? breakdown.paidLeaveBalance}</td></tr>
                            <tr><th>Paid Holidays</th><td>{breakdown.paidHolidayDays || 0}</td><th>Total Paid Days</th><td>{breakdown.totalPaidDays ?? breakdown.payableDays}</td></tr>
                            <tr><th>LOP Days</th><td>{breakdown.unpaidLeave}</td><th>Absent Days</th><td>{breakdown.absentDays}</td></tr>
                            <tr><th>Payable Days</th><td>{breakdown.payableDays}</td><th>Per Day Salary</th><td>{currency(breakdown.perDaySalary)}</td></tr>
                            <tr><th>Salary Deduction</th><td>{currency(breakdown.salaryDeduction)}</td><th>Final Salary</th><td>{currency(breakdown.finalSalary)}</td></tr>
                            <tr><th>Status</th><td>{breakdown.status}</td><th>Monthly Allocation</th><td>{breakdown.monthlyLeaveAllocation}</td></tr>
                          </tbody>
                        </table>
                      ) : <div>No payroll data available.</div>}
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-header"><h4>Salary History</h4></div>
                    <div className="card-body table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>Month</th>
                            <th>Year</th>
                            <th>Final Salary</th>
                            <th>Deduction</th>
                            <th>Status</th>
                            <th>Payment Date</th>
                            <th>Salary Slip</th>
                          </tr>
                        </thead>
                        <tbody>
                          {history.map((item) => (
                            <tr key={item._id}>
                              <td>{months[item.month - 1]}</td>
                              <td>{item.year}</td>
                              <td>{currency(item.finalSalary)}</td>
                              <td>{currency(item.salaryDeduction)}</td>
                              <td>{item.status}</td>
                              <td>{item.paymentDate ? new Date(item.paymentDate).toLocaleDateString() : '-'}</td>
                              <td>
                                {item.status === 'Paid' ? (
                                  <button className="btn btn-sm btn-primary" onClick={() => routerHistory.push(`/salary-slip/${item._id}`)}>View Slip</button>
                                ) : '-'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
      </section>
    </div>
    ):
    <Loading/>
    }
    </>
  )
}

export default Salary;
