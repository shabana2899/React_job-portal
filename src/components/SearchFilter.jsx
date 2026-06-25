function SearchFilter({
  search,
  setSearch,
  location,
  setLocation,
}) {
  return (
    <div className="searchBox">
      <input
        type="text"
        placeholder="Search Job..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <select
        value={location}
        onChange={(e) =>
          setLocation(e.target.value)
        }
      >
        <option value="">
          All Locations
        </option>

        <option value="Chennai">
          Chennai
        </option>

        <option value="Bangalore">
          Bangalore
        </option>

        <option value="Hyderabad">
          Hyderabad
        </option>
      </select>
    </div>
  );
}

export default SearchFilter;