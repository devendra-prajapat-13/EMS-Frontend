import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import HeaderSection from "../../components/HeaderSection";
import { assignSalary, getEmployees, getLeaders } from "../../http";
import "react-datepicker/dist/react-datepicker.css";
import { useSelector } from "react-redux";
import { hasMinLength, isPositiveNumber } from "../../utils/validation";


const AssignSalary = () =>
{
  const initialState = {salary:'', basicSalary:'', bonus:'', reasonForBonus:''}
  const [formData,setFormData] = useState(initialState);
  const [selectedEmployee, setSelectedEmployee] = useState();
  const [employees, setEmployees] = useState();

  useEffect(() => {
    const fetchEmployees = async () => {
        const emps = await getEmployees();
        const leaders = await getLeaders();
        setEmployees([...emps.data,...leaders.data]);
    }
    fetchEmployees();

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
        if(!selectedEmployee) return toast.error('Please select an employee');
        if(!salary || !basicSalary || !bonus || !reasonForBonus) return toast.error('All Field Required');
        if(!isPositiveNumber(salary)) return toast.error('Salary must be greater than 0');
        if(!isPositiveNumber(basicSalary)) return toast.error('Basic salary must be greater than 0');
        if(Number(basicSalary) > Number(salary)) return toast.error('Basic salary cannot be greater than total salary');
        if(Number(bonus) < 0) return toast.error('Bonus cannot be negative');
        if(!hasMinLength(reasonForBonus, 3)) return toast.error('Reason must be at least 3 characters');
        formData["employeeID"] = selectedEmployee;
        const res = await assignSalary(formData);
        const {success} = res;
        console.log(res)
        if(success) {
          toast.success("Salary Assigned!");
        }    

        setFormData(initialState);
    }

    return(
        <>
        <div className="main-content">
        <section className="section">
            <HeaderSection title='Salary'/>
                <div className="card">
                  <div className="card-body pr-5 pl-5 m-1">
                    <form className='row' onSubmit={onSubmit} id='addUserForm'>
                        
        <div className="form-group col-md-4">
        <label>Employees</label>  
          <select
            className='form-control select2'
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
          >
            <option value="">Employees</option>
            {employees?.map((employee) => (
              <option key={employee._id} value={employee.id}>
                {employee.name}
              </option>
            ))}
          </select>
        </div>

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
                            <button className='btn btn-primary btn-lg' type='submit' style={{width:'30vh'}}>Assign Salary</button>
                        </div>

                    </form>
                  </div>
                </div>
        </section>
      </div>
      </>
    )
}

export default AssignSalary;
