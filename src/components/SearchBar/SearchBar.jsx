import SingleApp from "../SingleApp/SingleApp";

const SearchBar = ({ searchValue, setSearchValue }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(searchValue);
  };

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value.toLowerCase());
    // console.log(searchValue);
  };

  //   console.log(filteredApps);

  return (
    <label className="input">
      <svg
        onClick={handleSubmit}
        className="h-[1em] opacity-50"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="2.5"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </g>
      </svg>
      <input
        defaultValue={searchValue}
        onChange={handleSearchChange}
        type="search"
        required
        placeholder="Search Apps"
      />
    </label>
  );
};

export default SearchBar;
