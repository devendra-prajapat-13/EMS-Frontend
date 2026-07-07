import { useSelector } from "react-redux";
import Admin from './Navigation/Admin';
import Leader from './Navigation/Leader';
import Employee from './Navigation/Employee';
import Brand from "./Brand";

const SideBar = () => {

  const { user } = useSelector(state => state.authSlice);

  return (
    <div className="main-sidebar">
      <aside id="sidebar-wrapper">
        <div className="sidebar-brand">
          <Brand className="bridgefix-sidebar-brand" />
        </div>
        <div className="sidebar-brand sidebar-brand-sm">
          <Brand className="bridgefix-sidebar-brand-sm" compact />
        </div>
        {
          (user.type === 'Admin') ? <Admin /> : (user.type === 'Leader') ? <Leader /> : <Employee />
        }
      </aside>
    </div>
  )
}

export default SideBar;
