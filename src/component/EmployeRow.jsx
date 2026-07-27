import React from "react";

function EmployeRow({ data, onDelete, onEdit }) {
  return (
    <tr>
      <td>{data.id}</td>
      <td>{data.name}</td>
      <td>{data.age}</td>
      <td>{data.department}</td>
      <td>{data.salary}</td>
      <td>{data.email}</td>

      <td>
        <button onClick={() => onEdit(data)}>
          Edit
        </button>

        <button onClick={() => onDelete(data.id)}>
          Delete
        </button>
      </td>
    </tr>
  );
}

export default EmployeRow;