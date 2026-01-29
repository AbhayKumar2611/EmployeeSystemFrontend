import React from "react";
import { useNavigate } from "react-router-dom";

const EmployeeCard = React.memo(({ employee }) => {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "On Leave":
        return "bg-yellow-100 text-yellow-800";
      case "Resigned":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleViewDetails = () => {
    navigate(`/employee/${employee._id}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">
            {employee.name}
          </h3>
          <p className="text-gray-600 text-sm mt-1">{employee.email}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}
        >
          {employee.status}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm">
          <span className="text-gray-500 w-24">Department:</span>
          <span className="text-gray-800 font-medium">
            {employee.department}
          </span>
        </div>
        <div className="flex items-center text-sm">
          <span className="text-gray-500 w-24">Role:</span>
          <span className="text-gray-800 font-medium">{employee.role}</span>
        </div>
      </div>

      <button
        onClick={handleViewDetails}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium"
      >
        View Details
      </button>
    </div>
  );
});

EmployeeCard.displayName = "EmployeeCard";

export default EmployeeCard;
