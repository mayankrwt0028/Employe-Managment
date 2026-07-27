import React from "react";
import EmployeRow from "./EmployeRow";

function EmployeTable({ data, onDelete, onEdit }) {
  return (
    <div>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((employe) => (
            <EmployeRow
              key={employe.id}
              data={employe}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeTable;