
import { NavLink } from "react-router-dom";

const CountsCard = ({title,icon,count,to}) =>
{
    const card = (
      <div className="card card-statistic-1">
        <div className="card-icon bg-primary">
          <i className={`far ${icon}`}></i>
        </div>
        <div className="card-wrap">
          <div className="card-header">
            <h4>{title}</h4>
          </div>
          <div className="card-body">
            {count}
          </div>
        </div>
      </div>
    );

    if(to) {
      return (
        <NavLink to={to} className="col-lg-3 col-md-6 col-sm-6 col-12 dashboard-count-link">
          {card}
        </NavLink>
      )
    }

    return (
      <div className="col-lg-3 col-md-6 col-sm-6 col-12">
        {card}
      </div>
    )
}

export default CountsCard;
