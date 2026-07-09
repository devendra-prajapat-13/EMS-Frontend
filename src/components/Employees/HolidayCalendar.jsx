import React, { useEffect, useMemo, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import '@fullcalendar/daygrid/main.css';
import { toast } from 'react-toastify';
import { getHolidays } from '../../http';
import Modal from '../modal/Modal';
import Loading from '../Loading';

const typeColors = {
  Festival: '#f59e0b',
  National: '#22c55e',
  'Company Holiday': '#3b82f6',
  'Optional Holiday': '#8b5cf6'
};

const formatDate = (value) => {
  if (!value) return '';
  const date = new Date(value);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const HolidayCalendar = () => {
  const [holidays, setHolidays] = useState();
  const [selectedHoliday, setSelectedHoliday] = useState(null);

  useEffect(() => {
    const fetchHolidays = async () => {
      const res = await getHolidays();
      if (res.success) setHolidays(res.data || []);
      else {
        toast.error(res.message || 'Failed to load holidays');
        setHolidays([]);
      }
    };

    fetchHolidays();
  }, []);

  const events = useMemo(() => (holidays || []).map((holiday) => ({
    id: holiday._id,
    title: holiday.holidayName,
    date: formatDate(holiday.holidayDate),
    backgroundColor: typeColors[holiday.holidayType] || '#64748b',
    borderColor: typeColors[holiday.holidayType] || '#64748b',
    extendedProps: { holiday }
  })), [holidays]);

  return (
    holidays ? (
      <div className="main-content">
        <section className="section">
          <div className="card">
            <div className="card-header d-flex justify-content-between">
              <h4>Holiday Calendar</h4>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <FullCalendar
                plugins={[dayGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                events={events}
                eventClick={(info) => setSelectedHoliday(info.event.extendedProps.holiday)}
                height="auto"
              />
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h4>Holiday List</h4></div>
            <div className="card-body table-responsive">
              <table className="table table-striped table-md center-text">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Holiday</th>
                    <th>Type</th>
                    <th>Paid</th>
                  </tr>
                </thead>
                <tbody>
                  {holidays.map((holiday) => (
                    <tr key={holiday._id}>
                      <td>{formatDate(holiday.holidayDate)}</td>
                      <td>{holiday.holidayName}</td>
                      <td style={{ color: typeColors[holiday.holidayType] || '#64748b' }}>{holiday.holidayType}</td>
                      <td>{holiday.isPaid ? 'Yes' : 'No'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {selectedHoliday && (
          <Modal close={() => setSelectedHoliday(null)} title={selectedHoliday.holidayName} width="520px">
            <div className="p-4">
              <table className="table">
                <tbody>
                  <tr><th>Date</th><td>{formatDate(selectedHoliday.holidayDate)}</td></tr>
                  <tr><th>Type</th><td>{selectedHoliday.holidayType}</td></tr>
                  <tr><th>Paid Leave</th><td>{selectedHoliday.isPaid ? 'Yes' : 'No'}</td></tr>
                  <tr><th>Description</th><td>{selectedHoliday.description || '-'}</td></tr>
                </tbody>
              </table>
            </div>
          </Modal>
        )}
      </div>
    ) : <Loading />
  );
};

export default HolidayCalendar;
