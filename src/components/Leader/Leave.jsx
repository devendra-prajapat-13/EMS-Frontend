import React, { useEffect, useState } from "react";
import { useParams, useHistory } from "react-router-dom";
import { getTeamLeaves_Leader, updateLeave_Leader } from "../../http";
import { toast } from "react-toastify";
import Loading from "../Loading";

const Leave = () => {
  const { id } = useParams();
  const history = useHistory();
  const [application, setApplication] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getTeamLeaves_Leader();
      const found = res.data && res.data.find((l) => l.id === id);
      setApplication(found || null);
    };
    fetchData();
  }, [id]);

  const approveApplication = async () => {
    if (!application) return;
    if (application.adminResponse === "Approved") {
      toast.error("Application already approved");
      return;
    }
    const updated = { ...application, adminResponse: "Approved" };
    const res = await updateLeave_Leader(id, updated);
    if (res && res.success) {
      toast.success("Leave Approved");
      setApplication(updated);
    }
  };

  const rejectApplication = async () => {
    if (!application) return;
    if (application.adminResponse === "Rejected") {
      toast.error("Application already rejected");
      return;
    }
    const updated = { ...application, adminResponse: "Rejected" };
    const res = await updateLeave_Leader(id, updated);
    if (res && res.success) {
      toast.success("Leave Rejected");
      setApplication(updated);
    }
  };

  if (application === null) return <Loading />;

  return (
    <div className="main-content">
      <section className="section">
        <div className="card">
          <div className="card-header d-flex justify-content-between">
            <h4>Application on {application?.appliedDate}</h4>
          </div>
        </div>

        <div className="col-md-9">
          <table className="table">
            <tbody>
              <tr>
                <th>Title</th>
                <td>{application?.title}</td>
              </tr>
              <tr>
                <th>Type</th>
                <td>{application?.type}</td>
              </tr>
              <tr>
                <th>Reason</th>
                <td>{application?.reason}</td>
              </tr>
              <tr>
                <th>Start Date</th>
                <td>{application?.startDate}</td>
              </tr>
              <tr>
                <th>End Date</th>
                <td>{application?.endDate}</td>
              </tr>
              <tr>
                <th>Applied Date</th>
                <td>{application?.appliedDate}</td>
              </tr>
              <tr>
                <th>Period(Days)</th>
                <td>{application?.period}</td>
              </tr>
              <tr>
                <th>Status</th>
                <td>{application?.adminResponse}</td>
              </tr>
              <tr>
                <th>Approver Name</th>
                <td>{application?.approverName || "N/A"}</td>
              </tr>
              <tr>
                <th>Approver Role</th>
                <td>{application?.approverRole || "N/A"}</td>
              </tr>
              <tr>
                <th>Approval Date</th>
                <td>
                  {application?.approverDate
                    ? new Date(application?.approverDate).toLocaleDateString()
                    : "N/A"}
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ marginTop: "20px" }}>
            <button onClick={approveApplication} className="btn btn-success">
              Approve
            </button>
            <button
              onClick={rejectApplication}
              className="btn btn-danger"
              style={{ marginLeft: "10px" }}
            >
              Reject
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Leave;

