import React, { useEffect, useState } from "react";

function EmployeeForm({ employe, onUpdate, addUser }) {
  const [formData, setFormData] = useState(employe);

  useEffect(() => {
    setFormData(employe);
  }, [employe]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (formData.id) {
      onUpdate(formData);
    } else {
      addUser(formData);
    }
  }

  return (
    <div>
      <h2>
        {formData.id ? "Edit Employee" : "Add Employee"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="number"
          placeholder="Age"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Department"
          name="department"
          value={formData.department}
          onChange={handleChange}
        />

        <input
          type="number"
          placeholder="Salary"
          name="salary"
          value={formData.salary}
          onChange={handleChange}
        />

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <button type="submit">
          {formData.id ? "Update Employee" : "Add Employee"}
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm;