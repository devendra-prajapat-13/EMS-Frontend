import React, { useEffect, useState } from 'react'
import { markEmployeeAttendance, viewEmployeeAttendance } from '../../http';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Loading from '../Loading';







const Attendance = () => {
  const {user} = useSelector(state => state.authSlice);
  const [isAttendanceMarked, setIsAttendanceMarked] = useState(false);
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedDay, setSelectedDay] = useState('');
  const [attendanceMode, setAttendanceMode] = useState('Office');
  const [attendanceStatus, setAttendanceStatus] = useState('Present');
  const [attendance, setAttendance] = useState();
  const [isMarkingAttendance, setIsMarkingAttendance] = useState(false);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2020 + 1 }, (_, index) => 2020 + index);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const selectedMonthNumber = selectedMonth ? months.findIndex(month => month===selectedMonth)+1 : '';
  const numOfDays = selectedMonthNumber ? new Date(Number(selectedYear) || currentYear, selectedMonthNumber, 0).getDate() : 0;
  const days = Array.from({ length: numOfDays }, (_, index) => index + 1);

  const getCurrentLocation = () => new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => resolve({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      }),
      () => reject(new Error('Please allow location permission to mark office attendance')),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  });

  useEffect(() => {
    const storedData = localStorage.getItem(user.id);
    if(storedData){
      const data = JSON.parse(storedData);
      console.log(data)
      const dt = data.date + "/" + data.month + "/" + data.year;
      if(dt===new Date().toLocaleDateString()){
        setIsAttendanceMarked(true);
      }
      else localStorage.clear();
    }
  },[]);

  useEffect(()=>{
    const dt = new Date();
    const obj = {
      "employeeID": user.id,
      "year": dt.getFullYear(),
      "month":dt.getMonth()+1
    }
    const fetchData = async () => {
      const res = await viewEmployeeAttendance(obj);
      const {data} = res;
      setAttendance(data);
    } 
    fetchData();

  },[]);



  const markAttendance = async () => {
    if (isAttendanceMarked || isMarkingAttendance) return;
    setIsMarkingAttendance(true);
    const payload = {"employeeID": user.id, mode: attendanceStatus === 'WFH' ? 'Work From Home' : attendanceMode, status: attendanceStatus};

    if (payload.mode === 'Office' && ['Present', 'Half Day'].includes(attendanceStatus)) {
      try {
        const location = await getCurrentLocation();
        payload.latitude = location.latitude;
        payload.longitude = location.longitude;
      }
      catch (error) {
        toast.error(error.message);
        setIsMarkingAttendance(false);
        return;
      }
    }

    try {
      const res = await markEmployeeAttendance(payload);
      const { success } = res;
      if(success) {
          toast.success(res.message);
          const {newAttendance} = res;
          const attendanceData = JSON.stringify(newAttendance);
          localStorage.setItem(user.id, attendanceData);
          setAttendance((old) => {
            const list = Array.isArray(old) ? old : [];
            const exists = list.some((item) => item._id === newAttendance._id);
            return exists ? list : [...list, newAttendance];
          });
          setIsAttendanceMarked(true);
      }
      else {
          toast.error(res.message || 'Failed to mark attendance');
      }
    }
    finally {
      setIsMarkingAttendance(false);
    }
  }


  const searchAttendance = async () => {
      const obj = {
        "employeeID": user.id
      }
      if(selectedYear){
        obj["year"] = selectedYear;
      }
      if(selectedMonth){
        obj["month"] = selectedMonthNumber;
      }
      if(selectedDay){
        obj["date"] = selectedDay;
      }

      const res = await viewEmployeeAttendance(obj);
      const {data} = res;
      setAttendance(data);
  }
  return (
    <>
    {
      attendance? 
      (<div className="main-content">
      <section className="section">
              <div className="card">
                <div className="card-header d-flex justify-content-between">
                  <h4>Attendance</h4>
                  <button disabled={isAttendanceMarked || isMarkingAttendance} className={`btn btn-lg ${isAttendanceMarked?"btn-secondary":"btn-primary"} btn-icon-split`} onClick={markAttendance}>{isAttendanceMarked ? "Attendance Marked" : isMarkingAttendance ? "Marking..." : "Mark Attendance"}</button>
                </div>
              </div>
        
        <div className="attendance-filter-row d-flex justify-content-center w-100">
         <div className="col">
          <select
            className='form-control select2'
            value={attendanceStatus}
            onChange={(e) => setAttendanceStatus(e.target.value)}
            disabled={isAttendanceMarked}
          >
            <option value="Present">Present</option>
            <option value="Half Day">Half Day</option>
            <option value="WFH">WFH</option>
            <option value="Leave">Leave</option>
            <option value="Absent">Absent</option>
          </select>
        </div>

         <div className="col">
          <select
            className='form-control select2'
            value={attendanceMode}
            onChange={(e) => setAttendanceMode(e.target.value)}
            disabled={isAttendanceMarked || attendanceStatus === 'WFH' || attendanceStatus === 'Leave' || attendanceStatus === 'Absent'}
          >
            <option value="Office">Office</option>
            <option value="Work From Home">Work From Home</option>
          </select>
        </div>
         
         <div className="col">
          <select
            className='form-control select2'
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="">Year</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
  
        <div className="col">
          <select
            className='form-control select2'
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option value="">Month</option>
            {months.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
        </div>
        <div className="col">
          <select
          className='form-control select2'
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
          >
            <option value="">Day</option>
            {days.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
        </div>
        <button onClick={searchAttendance} className="btn btn-lg btn-primary col">Search</button>
      </div>
      </section>
      <div className="table-responsive">
          <table className="table table-striped table-md center-text">
              <thead>
                 <tr>
                    <th>#</th>
                    <th>Date</th>
                    <th>Day</th>
                    <th>Mode</th>
                    <th>Distance</th>
                    <th>Status</th>
                </tr>
              </thead>
              <tbody>
               {
                attendance?.map((attendance,idx) => 
                <tr key={attendance._id || idx}> 
                <td>{idx+1}</td>  
                <td>{attendance.date+"/"+attendance.month+"/"+attendance.year}</td>
                <td>{attendance.day}</td>
                <td>{attendance.mode || 'Office'}</td>
                <td>{attendance.distanceFromOffice ? `${attendance.distanceFromOffice} m` : '-'}</td>
                <td>{attendance.status || (attendance.mode === 'Work From Home' ? 'WFH' : attendance.present===true ? "Present" : "Absent")}</td>
                </tr> 
                )
               }            
              </tbody>
          </table>
      </div>
    </div>
  ):
  <Loading/>
    }
    </>
      )
}

export default Attendance;
