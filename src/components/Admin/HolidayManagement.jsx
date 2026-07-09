import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { addHoliday, deleteHoliday, getHolidays, updateHoliday } from '../../http';
import Modal from '../modal/Modal';
import Loading from '../Loading';

const initialForm = {
  holidayName: '',
  holidayDate: '',
  holidayType: 'Festival',
  description: '',
  isPaid: true
};

const formatDate = (value) => {
  if (!value) return '';
  const date = new Date(value);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const HolidayManagement = () => {
  const [holidays, setHolidays] = useState();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingHoliday, setEditingHoliday] = useState(null);
  const [deleteHolidayTarget, setDeleteHolidayTarget] = useState(null);
  const [form, setForm] = useState(initialForm);
  const pageSize = 8;

  const fetchHolidays = async () => {
    const res = await getHolidays();
    if (res.success) setHolidays(res.data || []);
    else {
      toast.error(res.message || 'Failed to load holidays');
      setHolidays([]);
    }
  };

  useEffect(() => {
    fetchHolidays();
  }, []);

  const filteredHolidays = useMemo(() => {
    const text = search.trim().toLowerCase();
    return (holidays || []).filter((holiday) => {
      if (!text) return true;
      return String(holiday.holidayName || '').toLowerCase().includes(text) ||
        String(holiday.holidayType || '').toLowerCase().includes(text) ||
        String(holiday.description || '').toLowerCase().includes(text);
    });
  }, [holidays, search]);

  const totalPages = Math.max(1, Math.ceil(filteredHolidays.length / pageSize));
  const pagedHolidays = filteredHolidays.slice((page - 1) * pageSize, page * pageSize);

  const openAddModal = () => {
    setEditingHoliday(null);
    setForm(initialForm);
    setModalOpen(true);
  };

  const openEditModal = (holiday) => {
    setEditingHoliday(holiday);
    setForm({
      holidayName: holiday.holidayName || '',
      holidayDate: formatDate(holiday.holidayDate),
      holidayType: holiday.holidayType || 'Festival',
      description: holiday.description || '',
      isPaid: Boolean(holiday.isPaid)
    });
    setModalOpen(true);
  };

  const onInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((old) => ({ ...old, [name]: type === 'checkbox' ? checked : value }));
  };

  const saveHoliday = async (e) => {
    e.preventDefault();
    const res = editingHoliday
      ? await updateHoliday(editingHoliday._id, form)
      : await addHoliday(form);

    if (res.success) {
      toast.success(editingHoliday ? 'Holiday updated' : 'Holiday added');
      setModalOpen(false);
      fetchHolidays();
    }
    else {
      toast.error(res.message || 'Failed to save holiday');
    }
  };

  const onDeleteHoliday = async () => {
    if (!deleteHolidayTarget) return;
    const res = await deleteHoliday(deleteHolidayTarget._id);
    if (res.success) {
      toast.success('Holiday deleted');
      setDeleteHolidayTarget(null);
      fetchHolidays();
    }
    else {
      toast.error(res.message || 'Failed to delete holiday');
    }
  };

  return (
    holidays ? (
      <div className="main-content">
        <section className="section">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h4>Holiday Management</h4>
              <button className="btn btn-primary" onClick={openAddModal}>Add Holiday</button>
            </div>
          </div>

          <div className="row">
            <div className="col-md-4">
              <input
                className="form-control"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search holidays"
              />
            </div>
          </div>
        </section>

        <div className="table-responsive mt-3">
          <table className="table table-striped table-md center-text">
            <thead>
              <tr>
                <th>#</th>
                <th>Holiday Name</th>
                <th>Date</th>
                <th>Type</th>
                <th>Paid Leave</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {pagedHolidays.map((holiday, index) => (
                <tr key={holiday._id}>
                  <td>{((page - 1) * pageSize) + index + 1}</td>
                  <td>{holiday.holidayName}</td>
                  <td>{formatDate(holiday.holidayDate)}</td>
                  <td>{holiday.holidayType}</td>
                  <td className={holiday.isPaid ? 'text-success' : 'text-danger'}>{holiday.isPaid ? 'Yes' : 'No'}</td>
                  <td>{holiday.description || '-'}</td>
                  <td>
                    <button className="btn btn-sm btn-info mr-2" onClick={() => openEditModal(holiday)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => setDeleteHolidayTarget(holiday)}>Delete</button>
                  </td>
                </tr>
              ))}
              {pagedHolidays.length === 0 && (
                <tr><td colSpan="7">No holidays found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-end align-items-center mt-3">
          <button className="btn btn-light mr-2" disabled={page === 1} onClick={() => setPage((old) => old - 1)}>Previous</button>
          <span>Page {page} of {totalPages}</span>
          <button className="btn btn-light ml-2" disabled={page === totalPages} onClick={() => setPage((old) => old + 1)}>Next</button>
        </div>

        {modalOpen && (
          <Modal close={() => setModalOpen(false)} title={editingHoliday ? 'Edit Holiday' : 'Add Holiday'} width="650px">
            <form className="p-4" onSubmit={saveHoliday}>
              <div className="form-group">
                <label>Holiday Name</label>
                <input className="form-control" name="holidayName" value={form.holidayName} onChange={onInputChange} required />
              </div>
              <div className="form-group">
                <label>Holiday Date</label>
                <input className="form-control" type="date" name="holidayDate" value={form.holidayDate} onChange={onInputChange} required />
              </div>
              <div className="form-group">
                <label>Holiday Type</label>
                <select className="form-control" name="holidayType" value={form.holidayType} onChange={onInputChange}>
                  <option>Festival</option>
                  <option>National</option>
                  <option>Company Holiday</option>
                  <option>Optional Holiday</option>
                </select>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-control" name="description" value={form.description} onChange={onInputChange} />
              </div>
              <div className="form-group form-check">
                <input id="isPaid" className="form-check-input" type="checkbox" name="isPaid" checked={form.isPaid} onChange={onInputChange} />
                <label htmlFor="isPaid" className="form-check-label">Paid Leave</label>
              </div>
              <button className="btn btn-primary" type="submit">{editingHoliday ? 'Update' : 'Add'} Holiday</button>
            </form>
          </Modal>
        )}

        {deleteHolidayTarget && (
          <Modal close={() => setDeleteHolidayTarget(null)} title="Delete Holiday" width="480px">
            <div className="p-4">
              <p className="mb-1">Are you sure you want to delete this holiday?</p>
              <h6 className="mb-3">{deleteHolidayTarget.holidayName}</h6>
              <div className="d-flex justify-content-end">
                <button className="btn btn-light mr-2" onClick={() => setDeleteHolidayTarget(null)}>Cancel</button>
                <button className="btn btn-danger" onClick={onDeleteHoliday}>Delete</button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    ) : <Loading />
  );
};

export default HolidayManagement;
