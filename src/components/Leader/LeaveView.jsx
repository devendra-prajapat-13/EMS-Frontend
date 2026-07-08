import React, { useEffect, useState } from 'react'
import { getTeamLeaves_Leader } from '../../http';
import { useHistory } from "react-router-dom";
import Loading from '../Loading';

const LeaveView = () => {
  const [type, setType] = useState();
  const [status, setStatus] = useState();
  const [applications, setApplications] = useState();
  const history = useHistory();
  const [allApplications, setAllApplications] = useState();
  const [employeeMap, setEmployeeMap] = useState();

  useEffect(() => {
    const fetchData = async () => {
      const res = await getTeamLeaves_Leader();
      const { data } = res;
      setApplications(data);
      setAllApplications(data);

      // Build employee map for display
      let empObj = {};
      data.forEach(leave => {
        if (!empObj[leave.applicantID]) {
          empObj[leave.applicantID] = leave.applicantID;
        }
      });
      setEmployeeMap(empObj);
    }
    fetchData();
  }, []);

  const searchLeaveApplications = async () => {
    let filtered = allApplications;

    if (type) {
      filtered = filtered.filter(app => app.type === type);
    }
    if (status) {
      filtered = filtered.filter(app => app.adminResponse === status);
    }

    setApplications(filtered);
  }

  const resetFilters = () => {
    setApplications(allApplications);
    setType("");
    setStatus("");
  }

  return (
    <>
      {
        applications ?
          (<div className="main-content">
            <section className="section">
              <div className="card">
                <div className="card-header d-flex justify-content-between">
                  <h4>Team Leave Applications</h4>
                </div>
              </div>

              <div className="d-flex justify-content-center align-items-center w-100">

                <div className="form-group col-md-2">
                  <label>Leave Type</label>
                  <select name='type' value={type} onChange={(e) => setType(e.target.value)} className="form-control select2">
                    <option value="">Select</option>
                    <option value="Paid Leave">Paid Leave</option>
                    <option value="Unpaid Leave">Unpaid Leave</option>
                    <option value="Sick Leave">Sick Leave</option>
                    <option value="Casual Leave">Casual Leave</option>
                    <option value="Emergency Leave">Emergency Leave</option>
                    <option value="Work From Home">Work From Home</option>
                  </select>
                </div>
                <div className="form-group col-md-2">
                  <label>Status</label>
                  <select name='status' value={status} onChange={(e) => setStatus(e.target.value)} className="form-control select2">
                    <option value="">Select</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                <button onClick={searchLeaveApplications} className="btn btn-lg btn-primary col">Search</button>
                <button onClick={resetFilters} className="btn btn-lg btn-secondary col">Reset</button>
              </div>
            </section>
            <div className="table-responsive">
              <table className="table table-striped table-md center-text">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Employee ID</th>
                    <th>Type</th>
                    <th>Title</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {applications?.map((application, index) => (
                    <tr key={application.id}>
                      <td>{index + 1}</td>
                      <td>{application.name}</td>
                      <td>{application.type}</td>
                      <td>{application.title}</td>
                      <td>{application.startDate}</td>
                      <td>{application.endDate}</td>
                      <td>{application.appliedDate}</td>
                      <td>{application.adminResponse}</td>
                      <td><button onClick={() => { history.push(`/leader/leave/${application.id}`) }} className="btn btn-success">View</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>)
          : (<Loading />)
      }
    </>
  )
}

export default LeaveView;

