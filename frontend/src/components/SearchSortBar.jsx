import PropTypes from 'prop-types';

const SearchSortBar = ({ searchTerm, onSearchChange, sortAsc, onToggleSort }) => {
  return (
    <div className="toolbar">
      <input
        type="text"
        placeholder="Tìm kiếm theo tên..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="toolbar__search"
      />
      <button className="toolbar__sort" onClick={onToggleSort}>
        Sắp xếp theo tên: {sortAsc ? 'A → Z' : 'Z → A'}
      </button>
    </div>
  );
};

SearchSortBar.propTypes = {
  searchTerm: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  sortAsc: PropTypes.bool.isRequired,
  onToggleSort: PropTypes.func.isRequired
};

export default SearchSortBar;
