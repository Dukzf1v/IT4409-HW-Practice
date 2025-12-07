import { useEffect, useMemo, useState } from 'react';
import api from './services/api';
import StudentForm from './components/StudentForm.jsx';
import StudentTable from './components/StudentTable.jsx';
import SearchSortBar from './components/SearchSortBar.jsx';
import './App.css';

const initialForm = { name: '', age: '', class: '' };

const App = () => {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await api.get('/students');
        setStudents(response.data);
        setError('');
      } catch (err) {
        setError('Không thể tải danh sách học sinh.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    const normalizedTerm = searchTerm.toLowerCase();
    return students.filter((student) => student.name.toLowerCase().includes(normalizedTerm));
  }, [students, searchTerm]);

  const sortedStudents = useMemo(() => {
    const collator = new Intl.Collator('vi');
    return [...filteredStudents].sort((a, b) =>
      sortAsc ? collator.compare(a.name, b.name) : collator.compare(b.name, a.name)
    );
  }, [filteredStudents, sortAsc]);

  const resetForm = () => {
    setFormData(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (editingId) {
        const response = await api.put(`/students/${editingId}`, {
          name: formData.name,
          age: Number(formData.age),
          class: formData.class
        });
        setStudents((prev) => prev.map((stu) => (stu._id === editingId ? response.data : stu)));
        setFeedback('Đã cập nhật học sinh.');
      } else {
        const response = await api.post('/students', {
          name: formData.name,
          age: Number(formData.age),
          class: formData.class
        });
        setStudents((prev) => [...prev, response.data]);
        setFeedback('Đã thêm học sinh mới.');
      }
      resetForm();
    } catch (err) {
      setError('Có lỗi khi lưu dữ liệu.');
      console.error(err);
    } finally {
      setSubmitting(false);
      setTimeout(() => setFeedback(''), 3000);
    }
  };

  const handleEdit = (student) => {
    setFormData({ name: student.name, age: student.age, class: student.class });
    setEditingId(student._id);
    setFeedback('Đang chỉnh sửa học sinh...');
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Bạn có chắc muốn xóa học sinh này?');
    if (!confirmDelete) return;

    try {
      await api.delete(`/students/${id}`);
      setStudents((prev) => prev.filter((student) => student._id !== id));
      setFeedback('Đã xóa học sinh.');
    } catch (err) {
      setError('Không thể xóa học sinh.');
      console.error(err);
    }
  };

  const handleCancelEdit = () => {
    resetForm();
    setFeedback('Đã hủy chỉnh sửa.');
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Bài thực hành MERN • 6 bài</p>
          <h1>Quản lý học sinh</h1>
          <p className="subtitle">
            Thực hành CRUD đầy đủ với React, Express, MongoDB và Axios. Thêm, chỉnh sửa, xóa,
            tìm kiếm và sắp xếp học sinh trong vài cú nhấp chuột.
          </p>
        </div>
        <div className="hero__stats">
          <span className="hero__number">{students.length}</span>
          <span className="hero__label">Học sinh hiện có</span>
        </div>
      </header>

      <main>
        <SearchSortBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          sortAsc={sortAsc}
          onToggleSort={() => setSortAsc((prev) => !prev)}
        />

        {feedback && <div className="alert alert--success">{feedback}</div>}
        {error && <div className="alert alert--error">{error}</div>}
        {loading && <div className="alert">Đang tải dữ liệu...</div>}

        <StudentForm
          formData={formData}
          onChange={setFormData}
          onSubmit={handleSubmit}
          editing={Boolean(editingId)}
          onCancel={handleCancelEdit}
          submitting={submitting}
        />

        <StudentTable students={sortedStudents} onEdit={handleEdit} onDelete={handleDelete} />
      </main>
    </div>
  );
};

export default App;
