import React, { useEffect, useState } from "react";
import Navbar from "../component/Navbar";
import SearchBar from "../component/SearchBar";
import EmployeTable from "../component/EmployeTable";
import EmployeeForm from "../component/EmployeeForm";

function Dashboard() {
  const [selectEmploye, setSelectEmploye] = useState(null);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");

  const defaultData = [
    {
      id: 1,
      name: "John Doe",
      age: 28,
      department: "IT",
      salary: 60000,
      email: "john@example.com",
    },
    {
      id: 2,
      name: "Sarah Smith",
      age: 25,
      department: "HR",
      salary: 50000,
      email: "sarah@example.com",
    },
    {
      id: 3,
      name: "Michael Johnson",
      age: 30,
      department: "Finance",
      salary: 70000,
      email: "michael@example.com",
    },
    {
      id: 4,
      name: "Emma Wilson",
      age: 27,
      department: "Marketing",
      salary: 55000,
      email: "emma@example.com",
    },
    {
      id: 5,
      name: "David Brown",
      age: 32,
      department: "Sales",
      salary: 65000,
      email: "david@example.com",
    },
  ];

  const [employees, setEmployees] = useState(() => {
    const savedEmploye = localStorage.getItem("Employes");

    if (savedEmploye) {
      return JSON.parse(savedEmploye);
    }

    return defaultData;
  });

  useEffect(() => {
    localStorage.setItem("Employes", JSON.stringify(employees));
  }, [employees]);

  function handleDelete(id) {
    const deleteData = employees.filter((item) => item.id !== id);
    setEmployees(deleteData);
  }

  function handleEdit(data) {
    setSelectEmploye(data);
  }

  function handleUpdate(updatedEmploye) {
    const updatedData = employees.map((item) => {
      if (item.id === updatedEmploye.id) {
        return updatedEmploye;
      }

      return item;
    });

    setEmployees(updatedData);
    setSelectEmploye(null);
  }

function handleAddEmployee() {
  setSelectEmploye({
    name: "",
    age: "",
    department: "",
    salary: "",
    email: "",
  });
}

  function addUser(addedUser) {
    const newEmployee = {
      ...addedUser,
      id: Date.now(),
    };

    setEmployees((prevEmployees) => [
      ...prevEmployees,
      newEmployee,
    ]);

    setSelectEmploye(null);
  }

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase()) ||
      employee.department.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All Departments" ||
      employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  return (
    <div>
      <Navbar onAddEmployee={handleAddEmployee} />

      <SearchBar
        search={search}
        setSearch={setSearch}
        department={department}
        setDepartment={setDepartment}
      />

      <EmployeTable
        data={filteredEmployees}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      {selectEmploye && (
  <div className="modal-overlay">
    <div className="modal">
      <button
        className="close-btn"
        onClick={() => setSelectEmploye(null)}
      >
        ×
      </button>

      <EmployeeForm
        employe={selectEmploye}
        onUpdate={handleUpdate}
        addUser={addUser}
      />
    </div>
  </div>
)}
    </div>
  );
}

export default Dashboard;