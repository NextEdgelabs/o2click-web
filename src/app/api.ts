export const API = {
  domain: 'http://localhost:7200', //DEV
  // domain: 'https://api.o2click.in', //Prod

  endPoint: {
    //TEMPLATES
    // fetchAllRequest: '/api/adminService/fetchAllRequest',
    // // fetch new request
    // fetchNewRequest: '/api/adminService/fetchNewRequest',

    // // fetch Assigned request
    // fetchAssignedRequest: '/api/adminService/fetchAssignedRequest',

    // // fetch Inprogress request
    // fetchInprogressRequest: '/api/adminService/fetchInprogressRequest',

    // // fetch Overdue request
    // fetchOverdueRequest: '/api/adminService/fetchOverdueRequest',

    // // fetch Completed request
    // fetchCompletedRequest: '/api/adminService/fetchCompletedRequest',
    fetchNewNotifcationCount: '/api/adminNotification/fetchNewNotification',
    //fetch work order
    fetchWorkOrders: '/api/adminService/fetchWorkOrders',

    rejectWorkOrder: '/api/adminOurService/rejectWorkOrder',

    //fetch past service
    fetchPastServices: '/api/adminService/fetchPastServices',

    // fetch Chat APIs
    createNewMessage: '/api/chat/createNewMessage',
    fetchMessageOfOrderChat: '/api/chat/fetchMessageOfOrderChat',
    approveMessageStatus: '/api/chat/approveMessageStatus',
    editMessage: '/api/chat/editMessage',
    deleteMessage: '/api/chat/deleteMessage',

    // fetch site stats in workorder
    fetchSiteStats: '/api/adminService/fetchSiteStats',

    //fetch All Employees
    fetchAllEmployees: '/api/adminEmployee/fetchAllEmployee',
    fetchEmployee: '/api/adminEmployee/fetchEmployee',
    fetchUserWithId: '/api/adminUsers/fetchUserWithId',

    //Assigning task to employee
    assignTask: '/api/adminEmployee/assignTask',

    //fetch the details of employee to whom task is assigned
    fetchAssignedEmployee: '/api/adminEmployee/fetchAssignedEmployee',

    //adding employee
    addEmployee: '/api/adminEmployee/addEmployee',

    //fetch employee details with respect to their id
    fetchEmployeeDetailsWithId: '/api/adminEmployee/fetchEmployeeDetailsWithId',

    //Change employee active inactive status
    changeEmployeeStatus: '/api/adminEmployee/changeEmployeeStatus',

    // delete employee
    deleteEmployee: '/api/adminEmployee/deleteEmployee',

    // fetch new message count
    fetchNewMessageCount: '/api/chat/fetchNewMessageCount',

    //employee details updation
    updateEmployeeDetails: '/api/adminEmployee/updateEmployeeDetails',

    // fetch work order details with respect to employeee id
    fetchOrderWithEmployeeId: '/api/adminEmployee/fetchOrderWithEmployeeId',

    //change employee due date in work order details section
    updateEmployeeDueDate: '/api/adminService/updateEmployeeDueDate',

    //fetch All Services
    fetchAllServices: '/api/adminOurService/fetchAllServices',
    fetchServiceWithId: '/api/adminOurService/fetchServiceWithId',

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
    checkAndUpdateLastActiveTime: '/api/auth/checkAndUpdateLastActiveTime',

    //send otp to user
    sendOTPtoUser: '/api/auth/sendOTPtoUser',

    // verify OTP
    verifyOtp: '/api/auth/verifyOTPofUser',

    //Set Final status of service
    setFinalServiceStatus: '/api/adminService/setFinalServiceStatus',

    //fetch workorder details with respect to their id
    fetchDetailsWithId: '/api/adminService/fetchworkOrderWithId',

    //set completed respose
    setCompletedResponse: '/api/adminService/setCompletedResponse',

    //approve the employee messagee
    setIsApprovedTrue: '/api/chat/approveMessageStatus',

    //upload doucment in message model
    uploadDocToMessageModel: '/api/chat/uploadDocToMessageModel',

    //fetch adminconfig info
    fetchConfig: '/api/adminConfig/fetchConfigInfo',

    //update admin config info
    updateConfig: '/api/adminConfig/updateConfigInfo',

    //fetch all Transaction
    fetchAllTransaction: '/api/adminTransaction/fetchAllTransaction',

    //fetch transaction details with respect to id
    fetchTransactionDetailsWithId:
      '/api/adminTransaction/fetchTransactionDetailsWithId',

    //setting status of service is active or not
    setServiceStatus: '/api/adminOurService/setServiceStatus',

    //fetching all banners
    fetchBanners: '/api/adminBanner/fetchBanners',

    //creating banners
    addBannner: '/api/adminBanner/createBanner',

    // fetch Banner path
    fetchBannersPath: '/api/adminBanner/fetchBannersPath',

    //update Banner
    updateBanner: '/api/adminBanner/updateBanners',

    //fetch banners with id
    fetchBannerWithId: '/api/adminBanner/fetchBannerWithId',

    // update status of banner
    updateBannerStatus: '/api/adminBanner/setBannerStatus',

    // fetch dashboard data
    fetchDashboardData: '/api/adminDashboard/fetchDashboardData',

    //fetch withdrawal request
    fetchWithdrawalRequest: '/api/adminWithdrawal/fetchWithdrawalRequest',

    //fetch withdrawal request with Id
    fetchWithdrawalWithId: '/api/adminWithdrawal/fetchWithdrawalWithId',

    //fetch cashback config info
    fetchCashbackInfo: '/api/adminConfig/fetchCashbackInfo',

    //update cashback config info
    updateCashbackInfo: '/api/adminConfig/updateCashbackInfo',

    // fetch services for add employee module
    fetchServiceforEmployee: '/api/adminEmployee/fetchAllServices',

    //fetch employee notification
    fetchNotification: '/api/adminNotification/fetchNotification',

    //redirect to notification
    redirectToNotification: '/api/adminNotification/redirectToNotification',

    fetchExpressServiceCount: '/api/adminService/fetchExpressServiceCount',

    //fetch EmployeeCut information
    fetchEmployeeCutInfo: '/api/adminConfig/fetchEmployeeCutInfo',

    //fetching login user details
    fetchLoginUser: '/api/adminEmployee/fetchLoginUser',

    // change login in user profile image
    changeProfileImage: '/api/adminEmployee/changeProfileImage',

    // remove profile image
    removeProfileImage: '/api/adminEmployee/removeProfileImage',

    //update logged in user profile details
    updateProfileDetails: '/api/adminEmployee/updateProfileDetails',

    //fetch chart data in dashboard section
    fetchRevenueData: '/api/adminDashboard/fetchRevenueData',

    //fetch task data
    fetchTaskData: '/api/adminDashboard/fetchTaskData',

    //fetch privacy policy
    fetchPrivacyPolicy: '/api/adminConfig/fetchPrivacyPolicy',
    updateInfo: '/api/adminConfig/updateInfo',
    createInfo: '/api/adminConfig/createInfo',

    // generate Employee Report
    generateEmployeeReport: '/api/adminEmployee/generateEmployeeReport',

    // Report
    generateIndividualSectionReport:
      '/api/report/generateIndividualSectionReport',
    fetchAllReport: '/api/report/fetchAllReport',

    //  Faq
    addEditFaq: '/api/faq/addEditFaq',
    fetchFaqById: '/api/faq/fetchFaqById',
    fetchAllFaq: '/api/faq/fetchAllFaq',
    deleteFaq: '/api/faq/deleteFaq',
  },
};
