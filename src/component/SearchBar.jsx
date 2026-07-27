import React from "react";

function SearchBar({
  search,
  setSearch,
  department,
  setDepartment,
}) {
  return (
    <div>
      <div className="top-bar">
        <input
          type="text"
          placeholder="Search Employee"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option>All Departments</option>
          <option>IT</option>
          <option>HR</option>
          <option>Finance</option>
          <option>Marketing</option>
          <option>Sales</option>
        </select>
      </div>
    </div>
  );
}

export default SearchBar;