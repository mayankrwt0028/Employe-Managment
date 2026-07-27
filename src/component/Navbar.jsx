import React from "react";

function Navbar({ onAddEmployee }) {
  return (
    <div>
      <header>
        <h1>Employee Management</h1>

        <button onClick={onAddEmployee}>
          Add Employee
        </button>
      </header>
    </div>
  );
}

export default Navbar;