import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import HeaderSection from "../../components/HeaderSection";
import RowTeam from "../../components/rows/team-row";
import { deleteTeam, getTeams } from "../../http";
import { setTeam } from "../../store/team-slice";
import { setTeamMembers } from "../../store/user-slice";
import { confirmDelete } from "../../utils/confirmDialog";

const Teams = () =>
{
  const dispatch = useDispatch();
    dispatch(setTeam(null));
    dispatch(setTeamMembers(null))
    const [loading,setLoading] = useState(true);
    const [teams,setTeams] = useState({});
    
    useEffect(()=>{
        (async ()=>{
            const res = await getTeams();
            if(res.success)
            {
                setTeams(res.data);
                setLoading(false);
            }
        })();
    },[])

    const handleDelete = async (team) => {
        const confirmed = await confirmDelete({
            name: team.name,
            subject: 'teams',
            text: `You want to delete!\n${team.name}\nfrom teams`
        });
        if(!confirmed) return;
        const res = await deleteTeam(team.id);
        if(res.success) {
            setTeams((old) => old.filter((item) => item.id !== team.id));
            toast.success(res.message);
        } else {
            toast.error(res.message || 'Failed to delete team');
        }
    }

    return(
        <>
        <div className="main-content">
        <section className="section">
            <HeaderSection title='Teams'/>
                <div className="card">
                  <div className="card-header">
                    <h4>All Teams</h4>
                  </div>
                  <div className="card-body p-0">
                    <div className="table-responsive">
                      <table className="table table-striped table-md center-text">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Leader</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                        {
                          !loading && teams && teams.map((data,index)=>
                          {
                            return <RowTeam key={data.id || index} index={index+1} data={data} onDelete={handleDelete} />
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

export default Teams;
