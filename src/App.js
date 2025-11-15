
import './App.css';
import { Routes, Route } from 'react-router-dom';
import  AddEmployee  from './Pages/AddEmployee';
import EmployeeTable from './Pages/EmployeeTable';

function App() {
  return (
    <>
    <Routes>
      <Route path="/empTable" element={<EmployeeTable />} />
      <Route path="/addEmp" element={<AddEmployee/>} />
    </Routes>

    </>
  );
}

export default App;
