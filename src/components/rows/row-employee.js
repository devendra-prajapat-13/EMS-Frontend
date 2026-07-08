import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";


const RowEmployee = ({index,data,onDelete}) =>
{
    const {user} = useSelector(state => state.authSlice); 
    console.log(user)
    return(
        <tr>
            <td>{index}</td>
            <td><figure className="avatar"> <img src={data.image} alt={data.name}/> </figure></td>
            <td>{data.name}</td>
            <td>{data.email}</td>
            <td>{data.mobile}</td>
            <td><div className={`badge ${data.status==='Active' ? 'badge-primary' :'badge-danger'}`}>{data.status}</div></td>
            
            {
                user.type==="Admin"?
                (<td>
                { data.team ?
                    <NavLink to={`/team/${data.team.id}`} className='badge badge-primary team-name-badge'>
                    {data.team.name}
                </NavLink>
                :
                <div className='badge badge-light team-name-badge'>
                    No Team
                </div> }
            </td>)
            :""
            }
            {
                user.type==="Admin"?
                (<td>
                    <div className="table-action-buttons">
                        <NavLink to={`/employee/${data.id}`} className="btn table-action-detail">Detail</NavLink>
                        <button type="button" onClick={() => onDelete(data)} className="btn table-action-delete">Delete</button>
                    </div>
                </td>)
                :""
            }
        </tr>
    );
}

export default RowEmployee;
