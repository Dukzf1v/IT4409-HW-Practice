import PropTypes from 'prop-types';

const StudentTable = ({ students, onEdit, onDelete }) => {
  if (!students.length) {
    return (
      <div className="card empty-state">
        <p>Chưa có học sinh nào. Hãy thêm học sinh mới để bắt đầu.</p>
      </div>
    );
  }

  return (
    <div className="card table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Họ tên</th>
            <th>Tuổi</th>
            <th>Lớp</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.class}</td>
              <td className="table__actions">
                <button className="btn btn--ghost" onClick={() => onEdit(student)}>
                  Sửa
                </button>
                <button className="btn btn--danger" onClick={() => onDelete(student._id)}>
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

StudentTable.propTypes = {
  students: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      age: PropTypes.number.isRequired,
      class: PropTypes.string.isRequired
    })
  ).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
};

export default StudentTable;
