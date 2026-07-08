import { useState } from "react";
import { toast } from "react-toastify";
import HeaderSection from "../../components/HeaderSection";
import { addTeam } from "../../http";
import { hasMinLength, isValidImageFile } from "../../utils/validation";

const DEFAULT_TEAM_IMAGE = '/assets/icons/team.png';

const AddTeam = () =>
{
    const initialState = {name:'',description:'',image:''};
    const [imagePreview, setImagePreview] = useState(DEFAULT_TEAM_IMAGE);
    const [formData,setFormData] = useState(initialState);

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
    }

    const onSubmit = async (e) =>
    {
        e.preventDefault();

        const {name,description,image} = formData;
        if(!name || !description) return toast.error('All Field Required');;
        if(!hasMinLength(name, 3)) return toast.error('Team name must be at least 3 characters');
        if(!hasMinLength(description, 3)) return toast.error('Description must be at least 3 characters');
        if(!image) return toast.error('Please choose a team image');
        if(!isValidImageFile(image)) return toast.error('Only JPG or PNG images up to 2MB are allowed');

        const fd = new FormData();
        Object.keys(formData).map((key)=>
        {
            return fd.append(key,formData[key]);
        })
        const res = await addTeam(fd);
        if(res.success)
        {
            setFormData({...initialState});
            setImagePreview(DEFAULT_TEAM_IMAGE);
            toast.success(res.message);
        }
    }

    const captureImage = (e) =>
    {
        const file = e.target.files[0];
        if(!file) return;
        if(!isValidImageFile(file))
        {
            e.target.value = '';
            setFormData((old)=> ({...old, image:''}));
            setImagePreview(DEFAULT_TEAM_IMAGE);
            return toast.error('Only JPG or PNG images up to 2MB are allowed');
        }

        setFormData((old)=>
        {
            return{
                ...old,
                image:file
            }

        })
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () => setImagePreview(reader.result);
    }

    return(
        <>
        <div className="main-content">
        <section className="section">
            <HeaderSection title='Add Team'/>
                <div className="card">
                  <div className="card-body pr-5 pl-5 m-1">
                    <form className='row' onSubmit={onSubmit}>
                        <div className="form-group col-md-12 text-center">
                            <div className="input-group justify-content-center">
                                <input type="file" id='image' name='image' className="form-control d-none" onChange={captureImage} accept="image/*" />
                                <label htmlFor='image' className="image-preview-label"> <img className='form-image-preview' src={imagePreview} alt="Team preview" /> </label>
                            </div>
                        </div>

                        <div className="form-group col-md-12">
                            <label>Enter Team Name</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-user"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.name} type="text" id='name' name='name' className="form-control" minLength="3" maxLength="20" required/>
                            </div>
                        </div>

                        <div className="form-group col-md-12 ">
                            <label>Enter Team Description</label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                <div className="input-group-text">
                                    <i className="fas fa-file-alt"></i>
                                </div>
                                </div>
                                <input onChange={inputEvent} value={formData.description} type="text" id='description' name='description' className="form-control" minLength="3" maxLength="150" required/>
                            </div>
                        </div>

                        <div className="form-group text-center col-md-12">
                            <button className='btn btn-primary btn-lg' type='submit' style={{width:'30vh'}}>Add Team</button>
                        </div>

                    </form>
                  </div>
                </div>
        </section>
      </div>
      </>
    )
}

export default AddTeam;
