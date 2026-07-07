import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import HeaderSection from "../../components/HeaderSection";
import RowLeader from "../../components/rows/row-leader";
import { deleteUser, getLeaders } from "../../http";
import { confirmDelete } from "../../utils/confirmDialog";

const Leaders = () =>
{
    const [users,setUsers] = useState();
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        (async ()=>{
            const res = await getLeaders();
            if(res.success)
            {
                setUsers(res.data);
                setLoading(false);
            }
        })();
    },[])

    const handleDelete = async (leader) => {
        const confirmed = await confirmDelete({
            name: leader.name,
            subject: 'leaders',
            text: `You want to delete!\n${leader.name}\nfrom leaders`
        });
        if(!confirmed) return;
        const res = await deleteUser(leader.id);
        if(res.success) {
            setUsers((old) => old.filter((user) => user.id !== leader.id));
            toast.success(res.message);
        } else {
            toast.error(res.message || 'Failed to delete leader');
        }
    }

    return(
        <>
        <div className="main-content">
        <section className="section">
            <HeaderSection title='Leaders'/>
                <div className="card">
                  <div className="card-header">
                    <h4>All Leaders</h4>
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
                            <th>Leading Team</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                        {
                          !loading && users && users.map((data,index)=>
                          {
                            return <RowLeader key={data.id || index} index={index+1} data={data} onDelete={handleDelete} />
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

export default Leaders;
