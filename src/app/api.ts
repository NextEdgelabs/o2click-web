

export const API = {
  domain: 'http://localhost:7200', //DEV
  // domain: 'http://3.109.198.135:7200', //Prod

  endPoint: {
    //TEMPLATES
    fetchAllRequest: '/api/adminService/fetchAllRequest',

    //fetch All Employees
    fetchAllEmployees: '/api/adminEmployee/fetchAllEmployee',

    //Assigning task to employee
    assignTask: '/api/adminEmployee/assignTask',

    //fetch the details of employee to whom task is assigned
    fetchAssignedEmployee: '/api/adminEmployee/fetchAssignedEmployee',

    //adding employee
    addEmployee: '/api/adminEmployee/addEmployee',

    //fetch All Services
    fetchAllServices: '/api/adminOurService/fetchAllServices',

    //add services
    addService: '/api/adminOurService/AddServices',

    //update services
    updateService: '/api/adminOurService/updateServices',

    //fetch All users
    fetchAllUsers: '/api/adminUsers//fetchAllUsers',

    //fetch user enroll service
    fetchUserEnrollService: '/api/adminUsers/fetchUserEnrollService',

    //check if entered mobile number exist
    isMobileNoExist: '/api/auth/isMobileNoExist',

    //send otp to user
    sendOTPtoUser: '/api/auth/sendOTPtoUser',

    verifyOtp:'/api/auth/verifyOTPofUser'
  },

};
