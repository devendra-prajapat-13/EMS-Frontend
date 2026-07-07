import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import HeaderSection from "../../components/HeaderSection";
import RowEmployee from "../../components/rows/row-employee";
import { deleteUser, getEmployees } from "../../http";
import { confirmDelete } from "../../utils/confirmDialog";

const Employees = () =>
{
    const [users,setUsers] = useState();
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        (async ()=>{
            const res = await getEmployees();
            if(res.success)
            {
                setUsers(res.data);
                setLoading(false);
            }
        })();
    },[])

    const handleDelete = async (employee) => {
        const confirmed = await confirmDelete({
            name: employee.name,
            subject: 'employees',
            text: `You want to delete!\n${employee.name}\nfrom employees`
        });
        if(!confirmed) return;
        const res = await deleteUser(employee.id);
        if(res.success) {
            setUsers((old) => old.filter((user) => user.id !== employee.id));
            toast.success(res.message);
        } else {
            toast.error(res.message || 'Failed to delete employee');
        }
    }

    return(
        <>
        <div className="main-content">
        <section className="section">
            <HeaderSection title='Employees'/>
                <div className="card">
                  <div className="card-header">
                    <h4>All Employees</h4>
                  </div>
                  <div className="card-body p-0">
                    <div className="table-responsive">
                      <table className="table table-striped table-md center-text">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>Status</th>
                            <th>Team</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                        {
                          !loading && users && users.map((data,index)=>
                          {
                            return <RowEmployee key={data.id || index} index={index+1} data={data} onDelete={handleDelete} />
                          })
                        }
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
        </section>
      </div>
      </>
    )
}

export default Employees;
