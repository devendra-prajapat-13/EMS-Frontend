import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import HeaderSection from "../../components/HeaderSection";
import { getTeam, updateTeam } from "../../http";
import { hasMinLength, isValidImageFile } from "../../utils/validation";

const DEFAULT_TEAM_IMAGE = '/assets/icons/team.png';

const EditTeam = () =>
{
    const [imagePreview, setImagePreview] = useState(DEFAULT_TEAM_IMAGE);
    const [formData,setFormData] = useState({
        name:'',
        description:'',
        image:'',
        status:''
    });

    const [updateFormData,setUpdatedFormData] = useState({});
    
    const {id} = useParams();

    useEffect(()=>{
        (async () =>{
            const res = await getTeam(id);
            if(res.success)
            {
                setFormData(res.data);
                setImagePreview(res.data.image || DEFAULT_TEAM_IMAGE)
            }
        })();
    },[id])

    const fallbackTeamImage = (e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = DEFAULT_TEAM_IMAGE;
        setImagePreview(DEFAULT_TEAM_IMAGE);
    }

    const inputEvent = (e) =>
    {
        const {name,value} = e.target;
        setFormData((old)=>
        {
            return{
                ...old,
                [name]:value
            }

        })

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

        const {name,description} = formData;
        if(!name || !description) return toast.error('All Fields Required');
        if(!hasMinLength(name, 3)) return toast.error('Team name must be at least 3 characters');
        if(!hasMinLength(description, 3)) return toast.error('Description must be at least 3 characters');

        const fd = new FormData();
        Object.keys(updateFormData).map((key)=>
        {
            return fd.append(key,updateFormData[key]);
        })
        const res = await updateTeam(id,fd);
        return res.success && toast.success(res.message);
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
                image:file
            }
        })

        setUpdatedFormData((old)=>
        {
            return{
                ...old,
                image:file
            }
        })
        
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () =>
        {
            setImagePreview(reader.result);
        }
    }

    return(
        <>
        <div className="main-content">
        <section className="section">
            <HeaderSection title='Edit Team'/>
                <div className="card">
                  <div className="card-body pr-5 pl-5 m-1">
                    <form className='row' onSubmit={onSubmit}>
                        <div className="form-group col-md-12 text-center">
                            <div className="input-group justify-content-center">
                                <input type="file" id='image' name='image' className="form-control d-none" onChange={captureImage} accept="image/*" />
                                <label htmlFor='image' className="image-preview-label">
                                    <img className='form-image-preview' src={imagePreview || DEFAULT_TEAM_IMAGE} onError={fallbackTeamImage} alt="Team preview" />
                                </label>
                            </div>
                        </div>

                        <div className="form-group col-md-6">
                            <label>Enter Team Name</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-user"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.name} type="text" id='name' name='name' className="form-control" minLength="3" maxLength="20"/>
                            </div>
                        </div>

                        <div className="form-group col-md-6">
                            <label>Team Status</label>
                            <select name='status' onChange={inputEvent} value={formData.status} className="form-control select2">
                                <option>Active</option>
                                <option>Banned</option>
                                <option>Expired</option>
                                <option>Deleted</option>
                            </select>
                        </div>

                        <div className="form-group col-md-12 ">
                            <label>Enter Team Description</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-file-alt"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.description} type="text" id='description' name='description' className="form-control" minLength="3" maxLength="150"/>
                            </div>
                        </div>

                        <div className="form-group text-center col-md-12">
                            <button className='btn btn-primary btn-lg' type='submit' style={{width:'30vh'}}>Update Team</button>
                        </div>

                    </form>
                  </div>
                </div>
        </section>
      </div>
      </>
    )
}

export default EditTeam;
