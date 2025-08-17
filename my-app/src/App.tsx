import { useState } from "react";
import InputControl from "./components/InputFields/InputControl";
import DataTable from "./components/DataTable/DataTable";
import type { Column } from "./components/DataTable/DataTable";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const App = () => {
  const [inputValue, setInputValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");

  const sampleData: User[] = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Editor" },
  ];

  const columns: Column<User>[] = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "email", title: "Email", dataIndex: "email", sortable: true },
    { key: "role", title: "Role", dataIndex: "role", sortable: true },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Component Demo</h1>
      
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Input Controls</h2>
        <div className="space-y-4">
          <InputControl
            label="Username"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter username..."
            helperText="This is helper text"
            clearable
          />
          <InputControl
            label="Password"
            value={passwordValue}
            onChange={(e) => setPasswordValue(e.target.value)}
            placeholder="Enter password..."
            type="password"
            clearable
          />
          <InputControl
            label="Email (Error State)"
            value="invalid-email"
            placeholder="Enter email..."
            invalid
            errorMessage="Please enter a valid email address"
          />
          <InputControl
            label="Loading State"
            placeholder="Loading..."
            loading
          />
          <InputControl
            label="Disabled State"
            placeholder="Disabled input"
            disabled
          />
          <div className="grid grid-cols-3 gap-4">
            <InputControl placeholder="Small" size="sm" />
            <InputControl placeholder="Medium" size="md" />
            <InputControl placeholder="Large" size="lg" />
          </div>
          <div className="space-y-2">
            <InputControl placeholder="Filled" variant="filled" />
            <InputControl placeholder="Outlined" variant="outlined" />
            <InputControl placeholder="Ghost" variant="ghost" />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Data Table</h2>
        <DataTable
          data={sampleData}
          columns={columns}
          selectable
          onRowSelect={(selected) => console.log("Selected:", selected)}
        />
      </div>
    </div>
  );
};

export default App;
