// src/components/EmployeeDashboard.tsx
import React, { useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

// AG Grid styles
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

// Register all AG Grid community modules (required for v34+)
ModuleRegistry.registerModules([AllCommunityModule]);

// Employee data
import employeesData from "../data/employees.json";

const EmployeeDashboard: React.FC = () => {
  const [rowData] = useState(employeesData.employees);

  // Column definitions
  const columnDefs = [
    { headerName: "ID", field: "id", sortable: true, filter: true, width: 80 },
    { headerName: "First Name", field: "firstName", sortable: true, filter: true },
    { headerName: "Last Name", field: "lastName", sortable: true, filter: true },
    { headerName: "Email", field: "email", sortable: true, filter: true },
    { headerName: "Department", field: "department", sortable: true, filter: true },
    { headerName: "Position", field: "position", sortable: true, filter: true },
    {
      headerName: "Salary",
      field: "salary",
      sortable: true,
      filter: true,
      valueFormatter: (params: any) => `$${params.value.toLocaleString()}`,
    },
    { headerName: "Hire Date", field: "hireDate", sortable: true, filter: true },
    { headerName: "Age", field: "age", sortable: true, filter: true },
    { headerName: "Location", field: "location", sortable: true, filter: true },
    { headerName: "Performance", field: "performanceRating", sortable: true, filter: true },
    { headerName: "Projects Completed", field: "projectsCompleted", sortable: true, filter: true },
    {
      headerName: "Active",
      field: "isActive",
      sortable: true,
      filter: true,
      valueFormatter: (params: any) => (params.value ? "Yes" : "No"),
    },
    { headerName: "Manager", field: "manager", sortable: true, filter: true },
    {
      headerName: "Skills",
      field: "skills",
      sortable: false,
      filter: false,
      valueFormatter: (params: any) => params.value.join(", "),
    },
  ];

  const defaultColDef = {
    flex: 1,
    minWidth: 240,
    resizable: true,
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Employee Dashboard</h1>
      <div
        className="ag-theme-quartz"
        style={{ height: "50vh", width: "1400px", borderRadius: "12px" }}
      >
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs as any}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={10}
          animateRows={true}
        />
      </div>
    </div>
  );
};

export default EmployeeDashboard;
