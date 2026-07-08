import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import HeaderSection from "../../components/HeaderSection";
import { updateUser,getUser } from "../../http";
import Modal from '../../components/modal/Modal';
import { digitsOnly, hasMinLength, isValidEmail, isValidImageFile, isValidMobile } from "../../utils/validation";

const DEFAULT_USER_IMAGE = '/assets/icons/user.png';

const EditUser = () =>
{
    const initialState = {
        name:'',
        email:'',
        mobile:'',
        password:'',
        type:'',
        address:'',
        profile:'',
        status:''
    };
    const [imagePreview, setImagePreview] = useState(DEFAULT_USER_IMAGE);
    const [formData,setFormData] = useState(initialState);
    const [showModal,setShowModal] = useState(false);
    const [updateFormData,setUpdatedFormData] = useState({});

    const [userType,setUserType] = useState('User');

    const {id} = useParams();
    
    useEffect(()=>{
        (async()=>{
            const res = await getUser(id);
            if(res.success)
            {
                setUserType(res.data.type);
                setFormData(res.data)
                setImagePreview(res.data.image);
            }
        })();
    },[id])

    const inputEvent = (e) =>
    {
        const {name} = e.target;
        const value = name === 'mobile' ? digitsOnly(e.target.value, 10) : e.target.value;
        setFormData((old)=>
        {
            return{
                ...old,
                [name]:value
            }

        });
        setUpdatedFormData((old)=>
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
        console.log(updateFormData.type)
        console.log(formData.type)
        if(formData.name && !hasMinLength(formData.name, 4)) return toast.error('Name must be at least 4 characters');
        if(formData.email && !isValidEmail(formData.email)) return toast.error('Enter a valid email address');
        if(formData.mobile && !isValidMobile(formData.mobile)) return toast.error('Mobile number must be exactly 10 digits');
        if(formData.password && !hasMinLength(formData.password, 8)) return toast.error('Password must be at least 8 characters');
        if(updateFormData.type && !showModal) return setShowModal(true);

        const fd = new FormData();
        Object.keys(updateFormData).map((key)=>
        {
            return fd.append(key,updateFormData[key]);
        })
        const {success,message} = await updateUser(id,fd);
        console.log("Update User:",message)
        return (success) && toast.success(message)
    }

    const captureImage = (e) =>
    {
        const file = e.target.files[0];
        if(!file) return;
        if(!isValidImageFile(file))
        {
            e.target.value = '';
            return toast.error('Only JPG or PNG images up to 2MB are allowed');
        }

        setFormData((old)=>
        {
            return{
                ...old,
                profile:file
            }

        })

        setUpdatedFormData((old)=>
        {
            return{
                ...old,
                profile:file
            }

        })
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () =>
        {
            setImagePreview(reader.result);
        }
    }
    const modalAction = () => setShowModal(showModal? false : true);

    return(
        <>
        {
            showModal && 
            <Modal close={modalAction} title="Update User" width='35%'>
                <div className="row" style={{margin:'20px'}}>
                    <div className="col col-md-4">
                        <div className="input-group justify-content-center text-center">
                            <img className='form-image-preview' src={imagePreview || DEFAULT_USER_IMAGE} width='120' alt="User preview" /> 
                        </div>
                    </div>
                    <div className="col col-md-8">
                        <table className='table table-md'>
                            <tr>
                                <th>Name</th>
                                <td>{formData.name}</td>
                            </tr> 
                            <tr>
                                <th>Email</th>
                                <td>{formData.email}</td>
                            </tr>
                            <tr>
                                <th>User Type</th>
                                <td>{formData.type}</td>
                            </tr>
                        </table>
                    </div>
                </div>
                <div className="form-group col-md-12">
                    <label>Enter Your Password</label>
                    <div className="input-group">
                        <div className="input-group-prepend">
                        <div className="input-group-text">
                            <i className="fas fa-lock"></i>
                        </div>
                        </div>
                        <input onChange={inputEvent} value={formData.adminPassword} type="password" placeholder={`Enter Your Password To Change ${formData.name}'s Type`} id='adminPassword' name='adminPassword' className="form-control"/>
                    </div>
                </div>
                <div className="justify-content-center text-center mb-3">
                    <button className='btn btn-primary btn-lg' type='submit' form='updateUserForm' style={{width:'30vh'}}>Add {formData.type}</button>
                </div>
            </Modal>
        }
        <div className="main-content">
        <section className="section">
            <HeaderSection title={`Edit ${userType}`}/>
                <div className="card">
                  <div className="card-body pr-5 pl-5 m-1">
                    <form className='row' onSubmit={onSubmit} id='updateUserForm'>
                        <div className="form-group col-md-12 text-center">
                            <div className="input-group justify-content-center">
                                <input type="file" id='profile' name='profile' className="form-control d-none" onChange={captureImage} accept="image/*" />
                                <label htmlFor='profile' className="image-preview-label"> <img className='form-image-preview' src={imagePreview || DEFAULT_USER_IMAGE} alt="User preview" /> </label>
                            </div>
                        </div>

                        <div className="form-group col-md-4">
                            <label>Enter Name</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-user"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.name} type="text" id='name' name='name' className="form-control" minLength="4" maxLength="25"/>
                            </div>
                        </div>

                        <div className="form-group col-md-4">
                            <label>Enter Email</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-envelope"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.email} type="email" id='email' name='email' className="form-control"/>
                            </div>
                        </div>

                        <div className="form-group col-md-4">
                            <label>Enter Username</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-user-circle"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.username} type="text" id='username' name='username' className="form-control" minLength="4" maxLength="15"/>
                            </div>
                        </div>

                        <div className="form-group col-md-3">
                            <label>Enter Mobile Number</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-phone"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.mobile} type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength="10" id='mobile' name='mobile' className="form-control"/>
                            </div>
                        </div>

                        <div className="form-group col-md-3">
                            <label>Enter Password</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-lock"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.password} type="password" id='password' name='password' className="form-control" minLength="8"/>
                            </div>
                        </div>

                        <div className="form-group col-md-3">
                            <label>User Type</label>
                            <select name='type' onChange={inputEvent} value={formData.type} className="form-control select2">
                                <option>Employee</option>
                                <option>Leader</option>
                                <option>Admin</option>
                            </select>
                        </div>

                        <div className="form-group col-md-3">
                            <label>User Status</label>
                            <select name='status' onChange={inputEvent} value={formData.status} className="form-control select2">
                                <option>Active</option>
                                <option>Banned</option>
                            </select>
                        </div>

                        <div className="form-group col-md-12 ">
                            <label>Enter Address</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-map-marker-alt"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.address} type="text" id='address' name='address' className="form-control" maxLength="100"/>
                            </div>
                        </div>

                        <div className="form-group text-center col-md-12">
                            <button className='btn btn-primary btn-lg' type='submit' style={{width:'30vh'}}>Update {userType}</button>
                        </div>
                    </form>
                  </div>
                </div>
        </section>
      </div>
      </>
    )
}

export default EditUser;
