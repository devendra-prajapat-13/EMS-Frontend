import { NavLink } from "react-router-dom";

const DEFAULT_TEAM_IMAGE = '/assets/icons/team.png';
const DEFAULT_USER_IMAGE = '/assets/icons/user.png';

const RowTeam = ({index,data,onDelete}) =>
{
    const fallbackImage = (fallback) => (e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallback;
    };

    return(
        <tr>
            <td>{index}</td>
            <td><figure className="avatar table-avatar"> <img src={data.image || DEFAULT_TEAM_IMAGE} onError={fallbackImage(DEFAULT_TEAM_IMAGE)} alt={data.name}/> </figure></td>
            <td>{data.name}</td>
            <td>
                { data.leader && data.leader.id ?
                    <NavLink to={`/employee/${data.leader.id}`} className='badge  badge-primary' style={{padding:'0px 10px 0px 0px'}}>
                    <img src={data.leader.image || DEFAULT_USER_IMAGE} onError={fallbackImage(DEFAULT_USER_IMAGE)} className='avatar avatar-sm mr-2' alt="Person" width="96" height="96"/>
                    {data.leader.name}
                </NavLink>
                :
                <div className='badge  badge-light' style={{padding:'0px 10px 0px 0px'}}>
                    <img src='/assets/icons/user.png' className='avatar avatar-sm mr-2' alt="data" width="96" height="96"/>
                    No Leader
                </div> }
            </td>
            <td><div className={`badge ${data.status==='Active' ? 'badge-primary' :'badge-danger'}`}>{data.status}</div></td>
            <td>
                <div className="table-action-buttons">
                    <NavLink to={`/team/${data.id}`} className="btn table-action-detail">Detail</NavLink>
                    <button type="button" onClick={() => onDelete(data)} className="btn table-action-delete">Delete</button>
                </div>
            </td>
        </tr>
    );
}

export default RowTeam;
