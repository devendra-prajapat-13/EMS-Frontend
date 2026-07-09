import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { getEmployee, getLeader, updateSalary, viewAllSalaries } from '../../http';
import { toast } from 'react-toastify';
import Loading from '../Loading';
import HeaderSection from "../../components/HeaderSection";
import { hasMinLength, isPositiveNumber } from "../../utils/validation";





const SalaryView = () => {
    const {id} = useParams();
    const [salary, setSalary] = useState();
    const [employee, setEmployee] = useState();
    const initialState = {salary:'', basicSalary:'', bonus:'', reasonForBonus:''}
    const [formData,setFormData] = useState(initialState);


    useEffect(()=>{
        const fetchData = async () => {
            const obj = {
                "_id":id
            }
            const res = await viewAllSalaries(obj);
            const empRes = await getEmployee(res.data[0].employeeID);
            const leaderRes = await getLeader(res.data[0].employeeID)
            if(empRes.success) setEmployee(empRes.data);
            if(leaderRes.success) setEmployee(leaderRes.data);
            setSalary(res.data[0]);
        }
        fetchData();

    },[]);


    const inputEvent = (e) =>
    {
      console.log(formData);
        const {name,value} = e.target;
        setFormData((old)=>
        {
            return{
                ...old,
                [name]:value
            }

        })
    }

    const onSubmit = async (e) =>
    {
        e.preventDefault();
        const {salary, basicSalary, bonus, reasonForBonus} = formData;
        if(!salary || !basicSalary || !bonus || !reasonForBonus) return toast.error('All Field Required');
        if(!isPositiveNumber(salary)) return toast.error('Salary must be greater than 0');
        if(!isPositiveNumber(basicSalary)) return toast.error('Basic salary must be greater than 0');
        if(Number(basicSalary) > Number(salary)) return toast.error('Basic salary cannot be greater than total salary');
        if(Number(bonus) < 0) return toast.error('Bonus cannot be negative');
        if(!hasMinLength(reasonForBonus, 3)) return toast.error('Reason must be at least 3 characters');
        
        const d = new Date();
        
        formData["employeeID"] = employee.id;

        console.log(formData);


        const res = await updateSalary(formData);
        const {success} = res;
        console.log(res)
        if(success) {
          toast.success("Salary Updated!");
        }    

        setFormData(initialState);
    }
   
  return (
    <>
    {
      employee? (<div className="main-content">
      <section className="section">
              <div className="card">
                <div className="card-header d-flex justify-content-between">
                  <h4>Updated Salary from {salary?.assignedDate}</h4>
                </div>
              </div>
  
              <div className="col-md-9">
                      <table className='table'>
                        <tbody>
                          <tr>
                            <th>Name</th>
                            <td>{employee?.name}</td>
                          </tr>
                          <tr>
                            <th>Email</th>
                            <td>{employee?.email}</td>
                          </tr>
                          <tr>
                            <th>Username</th>
                            <td>{employee?.username}</td>
                          </tr>
                          <tr>
                            <th>Mobile Number</th>
                            <td>
                             {employee?.mobile}
                          </td>
                          </tr>
                          <tr>
                            <th>Total Salary</th>
                            <td>
                             {salary?.salary}
                          </td>
                          </tr>
                          <tr>
                            <th>Basic Salary</th>
                            <td>
                             {salary?.basicSalary ?? salary?.salary}
                          </td>
                          </tr>
                          <tr>
                            <th>Bonus</th>
                            <td>
                             {salary?.bonus}
                          </td>
                          </tr>
                          <tr>
                            <th>Reason</th>
                            <td>
                             {salary?.reasonForBonus}
                          </td>
                          </tr>
                          <tr>
                            <th>Last Updated</th>
                            <td>
                             {salary?.assignedDate}
                          </td>
                          </tr>
                         
                        </tbody>
                      </table>
                    
                    </div>
      </section>

      <section className="section">
            <HeaderSection title='Update Salary'/>
                <div className="card">
                  <div className="card-body pr-5 pl-5 m-1">
                    <form className='row' onSubmit={onSubmit} id='addUserForm'>
                        

                        <div className="form-group col-md-4">
                            <label>Enter Total Salary</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-pen"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.salary} type="number" min="1" id='salary' name='salary' className="form-control"/>
                            </div>
                        </div>

                        <div className="form-group col-md-4">
                            <label>Enter Basic Salary</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-pen"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.basicSalary} type="number" min="1" id='basicSalary' name='basicSalary' className="form-control"/>
                            </div>
                        </div>

                        <div className="form-group col-md-4">
                            <label>Enter Bonus</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-pen"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.bonus} type="number" min="0" id='bonus' name='bonus' className="form-control"/>
                            </div>
                        </div>
                           

                        <div className="form-group col-md-12 ">
                            <label>Enter Reason</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-book"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.reasonForBonus} type="text" id='reasonForBonus' name='reasonForBonus' className="form-control" minLength="3" maxLength="100"/>
                            </div>
                        </div>

                        <div className="form-group text-center col-md-12">
                            <button className='btn btn-primary btn-lg' type='submit' style={{width:'30vh'}}>Update Salary</button>
                        </div>

                    </form>
                  </div>
                </div>
        </section>
    </div>)
    : <Loading/>
  
    }
    </>
    
      )
}

export default SalaryView;
