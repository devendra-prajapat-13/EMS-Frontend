import { useState } from "react";
import { toast } from "react-toastify";
import HeaderSection from "../../components/HeaderSection";
import { applyforleave } from "../../http";
import { useSelector } from "react-redux";
import { hasMinLength, isPositiveNumber } from "../../utils/validation";

const ApplyForWFH = () => {
    const { user } = useSelector(state => state.authSlice);
    const initialState = { title: 'Work From Home Request', period: '', startDate: '', endDate: '', reason: '' };
    const [formData, setFormData] = useState(initialState);

    const inputEvent = (e) => {
        const { name, value } = e.target;
        setFormData((old) => ({ ...old, [name]: value }));
    }

    const onSubmit = async (e) => {
        e.preventDefault();
        const { title, startDate, endDate, reason, period } = formData;
        if (!title || !startDate || !endDate || !period || !reason) return toast.error('All Field Required');
        if (!hasMinLength(title, 3)) return toast.error('Title must be at least 3 characters');
        if (!isPositiveNumber(period)) return toast.error('Period must be greater than 0');
        if (new Date(endDate) < new Date(startDate)) return toast.error('End date cannot be before start date');
        if (!hasMinLength(reason, 3)) return toast.error('Reason must be at least 3 characters');

        const d = new Date();
        const payload = {
            ...formData,
            type: 'Work From Home',
            applicantID: user.id,
            appliedDate: d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate()
        };

        const res = await applyforleave(payload);
        if (res.success) {
            toast.success("Work From Home request sent!");
            setFormData(initialState);
        }
    }

    return (
        <div className="main-content">
            <section className="section">
                <HeaderSection title='Apply Work From Home' />
                <div className="card">
                    <div className="card-body pr-5 pl-5 m-1">
                        <form className='row' onSubmit={onSubmit}>
                            <div className="form-group col-md-6">
                                <label>Enter Title</label>
                                <div className="input-group">
                                    <div className="input-group-prepend">
                                        <div className="input-group-text">
                                            <i className="fas fa-laptop-house"></i>
                                        </div>
                                    </div>
                                    <input onChange={inputEvent} value={formData.title} type="text" id='title' name='title' className="form-control" minLength="3" maxLength="50" />
                                </div>
                            </div>

                            <div className="form-group col-md-6">
                                <label>Enter Period</label>
                                <div className="input-group">
                                    <div className="input-group-prepend">
                                        <div className="input-group-text">
                                            <i className="fas fa-calendar-day"></i>
                                        </div>
                                    </div>
                                    <input onChange={inputEvent} value={formData.period} type="number" min="1" id='period' name='period' className="form-control" />
                                </div>
                            </div>

                            <div className="form-group col-md-6">
                                <label>Start Date</label>
                                <div className="input-group">
                                    <div className="input-group-prepend">
                                        <div className="input-group-text">
                                            <i className="fa fa-calendar"></i>
                                        </div>
                                    </div>
                                    <input onChange={inputEvent} value={formData.startDate} type="date" id="startDate" name="startDate" className="form-control" />
                                </div>
                            </div>

                            <div className="form-group col-md-6">
                                <label>End Date</label>
                                <div className="input-group">
                                    <div className="input-group-prepend">
                                        <div className="input-group-text">
                                            <i className="fa fa-calendar"></i>
                                        </div>
                                    </div>
                                    <input onChange={inputEvent} value={formData.endDate} min={formData.startDate} type="date" id="endDate" name="endDate" className="form-control" />
                                </div>
                            </div>

                            <div className="form-group col-md-12">
                                <label>Enter Reason</label>
                                <div className="input-group">
                                    <div className="input-group-prepend">
                                        <div className="input-group-text">
                                            <i className="fas fa-book"></i>
                                        </div>
                                    </div>
                                    <input onChange={inputEvent} value={formData.reason} type="text" id='reason' name='reason' className="form-control" minLength="3" maxLength="150" />
                                </div>
                            </div>

                            <div className="form-group text-center col-md-12">
                                <button className='btn btn-primary btn-lg' type='submit' style={{ width: '30vh' }}>Apply WFH</button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ApplyForWFH;
