
  
  export const API = {
    domain: 'http://localhost:7200', //DEV
  
    endPoint: {
      //TEMPLATES
      fetchAllRequest: '/api/adminService/fetchAllRequest',

      //fetch All Employees
      fetchAllEmployees: '/api/adminEmployee/fetchAllEmployee',

      //Assigning task to employee
      assignTask:'/api/adminEmployee/assignTask',

      //fetch the details of employee to whom task is assigned
      fetchAssignedEmployee:'/api/adminEmployee/fetchAssignedEmployee',

      //adding employee
      addEmployee: '/api/adminEmployee/addEmployee'
    },
  };
  