import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { useHistory } from 'react-router-dom';
import { generatePayroll, getPayrollSummary, markPayrollPaid } from '../../http';
import Loading from '../Loading';

const currency = (value) => `Rs. ${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

const PayrollSummary = () => {
  const history = useHistory();
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [year, setYear] = useState(today.getFullYear());
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [rows, setRows] = useState();
  const [totals, setTotals] = useState();
  const [paymentForm, setPaymentForm] = useState({
    employeeID: '',
    paymentMethod: 'Bank Transfer',
    paymentRemarks: ''
  });

  const years = Array.from({ length: today.getFullYear() - 2020 + 1 }, (_, index) => 2020 + index);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const fetchPayroll = async () => {
    const res = await getPayrollSummary({ month, year });
    if (res.success) {
      setRows(res.data.rows || []);
      console.log(res.data.rows);
      setTotals(res.data.totals || {});
    }
    else {
      toast.error(res.message || 'Failed to load payroll');
      setRows([]);
      setTotals({});
    }
  };

  useEffect(() => {
    fetchPayroll();
  }, []);

  const departments = useMemo(() => {
    const values = new Set((rows || []).map((row) => row.department || 'N/A'));
    return Array.from(values).sort();
  }, [rows]);

  const filteredRows = useMemo(() => {
    const text = search.trim().toLowerCase();
    const filtered = (rows || []).filter((row) => {
      const matchesSearch = !text ||
        String(row.employeeName || '').toLowerCase().includes(text) ||
        String(row.employeeID || '').toLowerCase().includes(text);
      const matchesDepartment = !department || row.department === department;
      return matchesSearch && matchesDepartment;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'salary') return Number(b.finalSalary || 0) - Number(a.finalSalary || 0);
      return String(a.employeeName || '').localeCompare(String(b.employeeName || ''));
    });
  }, [rows, search, department, sortBy]);

  const onGeneratePayroll = async (regenerate = false) => {
    if (regenerate && !window.confirm('Regenerate payroll for this month? Existing pending payroll values will be recalculated.')) {
      return;
    }

    const res = await generatePayroll({ month, year, regenerate });
    if (res.success) {
      toast.success(regenerate ? 'Payroll regenerated' : 'Payroll generated');
      fetchPayroll();
    }
    else {
      toast.error(res.message || 'Failed to generate payroll');
    }
  };

  const onMarkPaid = async (employeeID) => {
    const res = await markPayrollPaid({
      employeeID,
      month,
      year,
      paymentMethod: paymentForm.employeeID === employeeID ? paymentForm.paymentMethod : 'Bank Transfer',
      paymentRemarks: paymentForm.employeeID === employeeID ? paymentForm.paymentRemarks : ''
    });

    if (res.success) {
      toast.success('Salary marked as paid and salary slip generated');
      setPaymentForm({ employeeID: '', paymentMethod: 'Bank Transfer', paymentRemarks: '' });
      fetchPayroll();
    }
    else {
      toast.error(res.message || 'Generate payroll before marking salary as paid');
    }
  };

  return (
    <>
      {
        rows ?
          (<div className="main-content">
            <section className="section">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h4>Payroll Summary</h4>
                  <div>
                    <button className="btn btn-primary mr-2" onClick={() => onGeneratePayroll(false)}>Generate Payroll</button>
                    <button className="btn btn-warning" onClick={() => onGeneratePayroll(true)}>Regenerate</button>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-2">
                  <select className="form-control" value={month} onChange={(e) => setMonth(Number(e.target.value))}>
                    {months.map((name, index) => <option key={name} value={index + 1}>{name}</option>)}
                  </select>
                </div>
                <div className="col-md-2">
                  <select className="form-control" value={year} onChange={(e) => setYear(Number(e.target.value))}>
                    {years.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </div>
                <div className="col-md-2 mt-1">
                  <button className="btn btn-primary btn-block" onClick={fetchPayroll}>View</button>
                </div>
                <div className="col-md-3">
                  <input className="form-control" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or employee ID" />
                </div>
                <div className="col-md-2">
                  <select className="form-control" value={department} onChange={(e) => setDepartment(e.target.value)}>
                    <option value="">All Departments</option>
                    {departments.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </div>
                <div className="col-md-1">
                  <select className="form-control" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="name">Name</option>
                    <option value="salary">Salary</option>
                  </select>
                </div>
              </div>

            </section>

            <div className="table-responsive mt-3">
              <table className="table table-striped table-md center-text">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Employee ID</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Total Salary</th>
                    <th>Basic Salary</th>
                    <th>PF Amount</th>
                    <th>Month Days</th>
                    <th>Present</th>
                    <th>Half Days</th>
                    <th>Half Day Deduction</th>
                    <th>WFH</th>
                    <th>Leave Taken</th>
                    <th>Available Before</th>
                    <th>Paid Used</th>
                    <th>Paid Holiday</th>
                    <th>Remaining</th>
                    <th>Carry</th>
                    <th>LOP</th>
                    <th>Absent</th>
                    <th>Payable</th>
                    <th>Total Paid Days</th>
                    <th>Working Hours</th>
                    <th>Per Day</th>
                    <th>Deduction</th>
                    <th>Final Salary</th>
                    <th>Status</th>
                    <th>Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((row) => (
                    <tr key={row.employeeID}>
                      <td>{row.employeeName}</td>
                      <td>{row.employeeID}</td>
                      <td>{row.department}</td>
                      <td>{row.designation}</td>
                      <td>{currency(row.monthlySalary)}</td>
                      <td>{currency(row.basicSalary ?? row.monthlySalary)}</td>
                      <td>{currency(row.pfAmount)}</td>
                      <td>{row.totalDaysInMonth || row.workingDays}</td>
                      <td>{row.presentDays}</td>
                      <td>{row.halfDays}</td>
                      <td>{currency(row.halfDayDeduction)}</td>
                      <td>{row.wfhDays}</td>
                      <td>{row.leaveTaken}</td>
                      <td>{row.availableLeaveBefore}</td>
                      <td>{row.paidLeaveUsed}</td>
                      <td>{row.paidHolidayDays || 0}</td>
                      <td>{row.remainingLeaveBalance ?? row.paidLeaveBalance}</td>
                      <td>{row.carryForwardLeave}</td>
                      <td>{row.unpaidLeave}</td>
                      <td>{row.absentDays}</td>
                      <td>{row.payableDays}</td>
                      <td>{row.totalPaidDays ?? row.payableDays}</td>
                      <td>{row.workingHours || 0}</td>
                      <td>{currency(row.perDaySalary)}</td>
                      <td>{currency(row.salaryDeduction)}</td>
                      <td>{currency(row.finalSalary)}</td>
                      <td>
                        <span className={`badge ${row.status === 'Paid' ? 'badge-success' : row.status === 'Pending' ? 'badge-warning' : 'badge-primary'}`}>
                          {row.status}
                        </span>
                      </td>
                      <td style={{ minWidth: 260 }}>
                        {row.status === 'Paid' ? (
                          <div>
                            {row.paymentMethod || 'N/A'}<br />
                            {row.paymentDate ? new Date(row.paymentDate).toLocaleDateString() : ''}
                            {row.payrollID && (
                              <button className="btn btn-sm btn-primary ml-5" onClick={() => history.push(`/salary-slip/${row.payrollID}`)}>Slip</button>
                            )}
                          </div>
                        ) : (
                          <div className="d-flex">
                            <select
                              className="form-control mr-1"
                              value={paymentForm.employeeID === row.employeeID ? paymentForm.paymentMethod : 'Bank Transfer'}
                              onChange={(e) => setPaymentForm((old) => ({ ...old, employeeID: row.employeeID, paymentMethod: e.target.value }))}
                            >
                              <option>Cash</option>
                              <option>Bank Transfer</option>
                              <option>UPI</option>
                              <option>Cheque</option>
                            </select>
                            <input
                              className="form-control mr-1"
                              placeholder="Remarks"
                              value={paymentForm.employeeID === row.employeeID ? paymentForm.paymentRemarks : ''}
                              onChange={(e) => setPaymentForm((old) => ({ ...old, employeeID: row.employeeID, paymentRemarks: e.target.value }))}
                            />
                            <button className="btn btn-success" onClick={() => onMarkPaid(row.employeeID)}>Paid</button>

                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>)
          : <Loading />
      }
    </>
  );
};

export default PayrollSummary;
