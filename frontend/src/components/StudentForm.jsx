import PropTypes from 'prop-types';

const StudentForm = ({ formData, onChange, onSubmit, editing, onCancel, submitting }) => {
  const handleChange = (e) => {
    onChange({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form className="card form" onSubmit={onSubmit}>
      <h2>{editing ? 'Chỉnh sửa học sinh' : 'Thêm học sinh mới'}</h2>
      <div className="form__grid">
        <label>
          Họ tên
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Tuổi
          <input
            type="number"
            name="age"
            min="1"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Lớp
          <input
            type="text"
            name="class"
            value={formData.class}
            onChange={handleChange}
            required
          />
        </label>
      </div>
      <div className="form__actions">
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? 'Đang xử lý...' : editing ? 'Lưu thay đổi' : 'Thêm học sinh'}
        </button>
        {editing && (
          <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={submitting}>
            Hủy
          </button>
        )}
      </div>
    </form>
  );
};

StudentForm.propTypes = {
  formData: PropTypes.shape({
    name: PropTypes.string,
    age: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    class: PropTypes.string
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  editing: PropTypes.bool.isRequired,
  onCancel: PropTypes.func.isRequired,
  submitting: PropTypes.bool.isRequired
};

export default StudentForm;
