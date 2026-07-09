import React, { useEffect, useState } from 'react'
import { getEmployees, getLeaders, viewAllSalaries } from '../../http';
import { useHistory } from "react-router-dom";
import Loading from '../Loading';


const Salaries = () => {
  
  const history = useHistory();
  const [employees, setEmployees] = useState([]);
  const [employeeMap, setEmployeeMap] = useState({});
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [salaries, setSalaries] = useState();

  useEffect(()=>{
    let empObj = {};
    const fetchData = async () => {
      const res = await viewAllSalaries({});
      setSalaries(res?.data || []);
    }

    const fetchEmployees = async () => {
      const emps = await getEmployees();
      const leaders = await getLeaders();
      emps?.data?.forEach(employee => empObj[employee.id] = [employee.name, employee.email]);
      leaders?.data?.forEach(leader => empObj[leader.id] = [leader.name, leader.email]);
      setEmployeeMap(empObj);
      setEmployees([...(emps?.data || []), ...(leaders?.data || [])]);
    }

    fetchData();
    fetchEmployees();

  },[]);

  const searchSalary = async () => {
      const obj = {
        
      }

      if(selectedEmployee){
        obj["employeeID"] = selectedEmployee;
      }
      const res = await viewAllSalaries(obj);
      setSalaries(res?.data || []);

  }

  const getEmployeeInfo = (employeeID) => {
    return employeeMap[employeeID] || ['Unknown Employee', 'Email not available'];
  }

  return (
    <>
    {
      salaries?
      (<div className="main-content">
      <section className="section">
              <div className="card">
                <div className="card-header d-flex justify-content-between">
                  <h4>Salaries</h4>
                </div>
              </div>
        
        <div className="d-flex justify-content-center align-items-center w-100">
  
        <div className="form-group col-md-6">
        <label>Employee</label>
          <select
            className='form-control select2'
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
          >
            <option value="">Employees</option>
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.name}
              </option>
            ))}
          </select>
        </div>
         
        <button onClick={searchSalary} className="btn btn-lg btn-primary col">Search</button>
      </div>
      </section>
      <div className="table-responsive">
          <table className="table table-striped table-md center-text">
              <thead>
                 <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Total Salary</th>
                    <th>Basic Salary</th>
                    <th>Bonus</th>
                </tr>
              </thead>
              
              <tbody className="sidebar-wrapper">
               {
                 salaries?.filter((salary) => employeeMap[salary.employeeID])?.map((salary,idx) => {
                  const [employeeName, employeeEmail] = getEmployeeInfo(salary.employeeID);

                  return (
                    <tr key={salary._id || idx} className='hover-effect' onClick={()=>history.push(`salary/${salary._id}`)}> 
                    <td>{idx+1}</td>  
                    <td>{employeeName}</td>
                    <td>{employeeEmail}</td>
                    <td>{salary.salary}</td>
                    <td>{salary.basicSalary ?? salary.salary}</td>
                    <td>{salary.bonus}</td>
                    </tr>
                  )
                })
              }            
              </tbody>
          </table>
      </div>
    </div>)
    :
    <Loading/>
    }
    </>

    
  )
}

export default Salaries;
