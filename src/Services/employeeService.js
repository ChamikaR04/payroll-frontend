import api from './api';
import { createFormData } from './formDataUtils';
export const employeeService={
    getEmployees:async()=>{
        try {
            const response=await api.get('/payroll/getAllEmp');
            return response.data;
        } catch (error) {
            throw error.response?.data||"Failed to fetch Employees";
        }
    },

    getEmpById:async(emp_no)=>{
        try {
            const response=await api.get('/payroll/getEmpById',{params:{emp_no:emp_no},});
            return response.data;
        } catch (error) {
            throw error.response?.data || "Failed to Fetch Employee By Id"
        }
    },
    getEmpByDept:async(department)=>{
        try {
            const response=await api.get('/payroll/getEmpByDep',{params:{department:department}});
            return response.data;
        } catch (error) {
            throw error.response?.data || "Failed to Fetch Employee By Dept"
        }
    },
     addEmployee: async (data, image) => {
  try {
    const formData = new FormData();

    formData.append(
      "data",
      new Blob([JSON.stringify(data)], { type: "application/json" })
    );

    if (image) {
      formData.append("image", image);
    }

    const response = await api.post("/payroll/addEmployee", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
  } catch (error) {
    console.error("Backend error:", error.response?.data);
    throw error.response?.data || "Failed to Add Employee";
  }
}

    }