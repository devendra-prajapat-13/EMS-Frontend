import { NavLink } from "react-router-dom";

const RowAdmin = ({index,data,onDelete}) =>
{
    return(
        <tr>
            <td>{index}</td>
            <td><figure className="avatar"> <img src={data.image} alt={data.name}/> </figure></td>
            <td>{data.name}</td>
            <td>{data.email}</td>
            <td>{data.mobile}</td>
            <td><div className={`badge ${data.status==='Active' ? 'badge-primary' :'badge-danger'}`}>{data.status}</div></td>
            <td>
                <div className="table-action-buttons">
                    <NavLink to={`/admin/${data.id}`} className="btn table-action-detail">Detail</NavLink>
                    <button type="button" onClick={() => onDelete(data)} className="btn table-action-delete">Delete</button>
                </div>
            </td>
        </tr>
    );
}

export default RowAdmin;
