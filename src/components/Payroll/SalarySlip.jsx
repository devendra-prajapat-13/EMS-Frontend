import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { getAdminPayrollSlip, getEmployeePayrollSlip } from '../../http';
import Loading from '../Loading';

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const currency = (value) => `Rs. ${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

const dateText = (value) => value ? new Date(value).toLocaleDateString('en-IN') : '-';
const bridgefixLogo = 'https://media.licdn.com/dms/image/v2/C560BAQETcyZERGmCpw/company-logo_200_200/company-logo_200_200/0/1641210365579/bridgefix_logo?e=2147483647&v=beta&t=Bzc5YXdIKlqYdUXuuOCirgGGzmFYjOnkvRerkC_HtuE';

const SalarySlip = () => {
  const { id } = useParams();
  const { user } = useSelector((state) => state.authSlice);
  const [slip, setSlip] = useState();

  useEffect(() => {
    const fetchSlip = async () => {
      const res = user?.type === 'Admin'
        ? await getAdminPayrollSlip(id)
        : await getEmployeePayrollSlip(id);

      if (res.success) setSlip(res.data);
      else {
        toast.error(res.message || 'Failed to load salary slip');
        setSlip(null);
      }
    };

    fetchSlip();
  }, [id, user]);

  if (slip === undefined) return <Loading />;

  if (!slip) {
    return (
      <div className="main-content">
        <section className="section">
          <div className="card"><div className="card-body">Salary slip not available.</div></div>
        </section>
      </div>
    );
  }

  const totalDeductions = Number(slip.salaryDeduction || 0) + Number(slip.pfAmount || 0);
  const payPeriod = `${months[slip.month - 1]} ${slip.year}`;

  return (
    <div className="main-content">
      <section className="section salary-slip-page">
        <div className="card salary-slip-actions">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h4>Salary Slip</h4>
            <button className="btn btn-primary" onClick={() => window.print()}>Print / Download</button>
          </div>
        </div>

        <div className="salary-slip">
          <div className="salary-slip-header">
            <div className="salary-slip-brand">
              <img className="salary-slip-logo" src={bridgefixLogo} alt="BridgeFix Technology" />
              <div style={{ marginTop: "15px" }}>
                <h2 style={{ fontWeight: "700" }} >BRIDGEFIX</h2>
                <h3  style={{ fontWeight: "600" }} >TECHNOLOGY</h3>

              </div>
            </div>
            <div className="salary-slip-meta">
              <strong>Pay Period</strong>
              <span>{payPeriod}</span>
              <strong>Slip No.</strong>
              <span>{slip.salarySlipNumber || `BF-${slip.year}${String(slip.month).padStart(2, '0')}`}</span>
            </div>
          </div>

          <div className="salary-slip-section salary-slip-grid">
            <div>
              <h5>Employee Details</h5>
              <table>
                <tbody>
                  <tr><th>Name</th><td>{slip.employeeName}</td></tr>
                  <tr><th>Employee ID</th><td>{slip.employeeID}</td></tr>
                  <tr><th>Department</th><td>{slip.department || 'N/A'}</td></tr>
                  <tr><th>Designation</th><td>{slip.designation || 'N/A'}</td></tr>
                </tbody>
              </table>
            </div>
            <div>
              <h5>Payment Details</h5>
              <table>
                <tbody>
                  <tr><th>Status</th><td>{slip.status}</td></tr>
                  <tr><th>Payment Date</th><td>{dateText(slip.paymentDate)}</td></tr>
                  <tr><th>Payment Method</th><td>{slip.paymentMethod || 'N/A'}</td></tr>
                  <tr><th>Generated On</th><td>{dateText(slip.salarySlipGeneratedAt || slip.updatedAt)}</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="salary-slip-section">
            <h5>Attendance Summary</h5>
            <div className="salary-slip-stats">
              <div><span>Month Days</span><strong>{slip.totalDaysInMonth || slip.workingDays}</strong></div>
              <div><span>Present</span><strong>{slip.presentDays}</strong></div>
              <div><span>Half Days</span><strong>{slip.halfDays}</strong></div>
              <div><span>WFH</span><strong>{slip.wfhDays}</strong></div>
              <div><span>Paid Leave</span><strong>{slip.paidLeaveUsed}</strong></div>
              <div><span>Paid Holiday</span><strong>{slip.paidHolidayDays || 0}</strong></div>
              <div><span>Absent</span><strong>{slip.absentDays}</strong></div>
              <div><span>Paid Days</span><strong>{slip.totalPaidDays ?? slip.payableDays}</strong></div>
              <div><span>Working Hours</span><strong>{slip.workingHours || 0}</strong></div>
            </div>
          </div>

          <div className="salary-slip-section salary-slip-grid">
            <div>
              <h5>Earnings</h5>
              <table>
                <tbody>
                  <tr><th>Gross Salary</th><td>{currency(slip.monthlySalary)}</td></tr>
                  <tr><th>Basic Salary</th><td>{currency(slip.basicSalary)}</td></tr>
                  <tr><th>Per Day Salary</th><td>{currency(slip.perDaySalary)}</td></tr>
                  <tr><th>Payable Salary</th><td>{currency(Number(slip.monthlySalary || 0) - Number(slip.salaryDeduction || 0))}</td></tr>
                </tbody>
              </table>
            </div>
            <div>
              <h5>Deductions</h5>
              <table>
                <tbody>
                  <tr><th>Attendance Deduction</th><td>{currency(slip.salaryDeduction)}</td></tr>
                  <tr><th>Half Day Deduction</th><td>{currency(slip.halfDayDeduction)}</td></tr>
                  <tr><th>PF ({Number(slip.pfPercentage || 0) * 100}%)</th><td>{currency(slip.pfAmount)}</td></tr>
                  <tr><th>Total Deduction</th><td>{currency(totalDeductions)}</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="salary-slip-net">
            <span>Net Pay</span>
            <strong>{currency(slip.finalSalary)}</strong>
          </div>

          <div className="salary-slip-footer">
            <p>This is a system generated salary slip from BridgeFix.</p>
            <p>{slip.paymentRemarks ? `Remarks: ${slip.paymentRemarks}` : ''}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SalarySlip;
