import apiClient from "./axios";
import {
  LoginDto,
  RegisterDto,
  AuthResponse,
  RefreshTokenDto,
  User,
  CreateUserDto,
  UpdateUserDto,
  ChangePasswordDto,
  Tenant,
  CreateTenantDto,
  School,
  CreateSchoolDto,
  Student,
  CreateStudentDto,
  UpdateStudentDto,
  Subject,
  CreateSubjectDto,
  Assessment,
  CreateAssessmentDto,
  Result,
  Payment,
  CreatePaymentDto,
  InitializePaymentDto,
  PaymentVerificationResponse,
  Subscription,
  SubscriptionPrice,
  Notification,
  AuditLog,
  ExportAuditLogsDto,
  ApiResponse,
  //PaginatedResponse, // To be considered, should impliment right from backend
} from "@/app/types";

// Authentication endpoints
export const authApi = {
  login: (data: LoginDto): Promise<ApiResponse<AuthResponse>> =>
    apiClient.post("/auth/login", data).then((res) => res.data),

  register: (data: RegisterDto): Promise<ApiResponse<User>> =>
    apiClient.post("/auth/register", data).then((res) => res.data),

  refreshToken: (data: RefreshTokenDto): Promise<ApiResponse<AuthResponse>> =>
    apiClient.post("/auth/refresh", data).then((res) => res.data),

  logout: (): Promise<ApiResponse<void>> =>
    apiClient.post("/auth/logout").then((res) => res.data),

  getProfile: (): Promise<ApiResponse<User>> =>
    apiClient.get("/auth/profile").then((res) => res.data),

  changePassword: (data: ChangePasswordDto): Promise<ApiResponse<void>> =>
    apiClient.post("/auth/change-password", data).then((res) => res.data),
};

// User endpoints
export const usersApi = {
  getUsers: (params?: { role?: string }): Promise<ApiResponse<User[]>> =>
    apiClient.get("/users", { params }).then((res) => res.data),

  createUser: (data: CreateUserDto): Promise<ApiResponse<User>> =>
    apiClient.post("/users", data).then((res) => res.data),

  getUser: (id: string): Promise<ApiResponse<User>> =>
    apiClient.get(`/users/${id}`).then((res) => res.data),

  updateUser: (id: string, data: UpdateUserDto): Promise<ApiResponse<User>> =>
    apiClient.patch(`/users/${id}`, data).then((res) => res.data),

  deleteUser: (id: string): Promise<ApiResponse<void>> =>
    apiClient.delete(`/users/${id}`).then((res) => res.data),
};

// Tenant endpoints
export const tenantsApi = {
  getTenants: (): Promise<ApiResponse<Tenant[]>> =>
    apiClient.get("/tenants").then((res) => res.data),

  createTenant: (data: CreateTenantDto): Promise<ApiResponse<Tenant>> =>
    apiClient.post("/tenants", data).then((res) => res.data),

  getTenant: (id: string): Promise<ApiResponse<Tenant>> =>
    apiClient.get(`/tenants/${id}`).then((res) => res.data),

  updateTenant: (
    id: string,
    data: Partial<CreateTenantDto>
  ): Promise<ApiResponse<Tenant>> =>
    apiClient.patch(`/tenants/${id}`, data).then((res) => res.data),

  deleteTenant: (id: string): Promise<ApiResponse<void>> =>
    apiClient.delete(`/tenants/${id}`).then((res) => res.data),
};

// School endpoints
export const schoolsApi = {
  getSchools: (): Promise<ApiResponse<School[]>> =>
    apiClient.get("/schools").then((res) => res.data),

  createSchool: (data: CreateSchoolDto): Promise<ApiResponse<School>> =>
    apiClient.post("/schools", data).then((res) => res.data),

  getSchool: (id: string): Promise<ApiResponse<School>> =>
    apiClient.get(`/schools/${id}`).then((res) => res.data),

  updateSchool: (
    id: string,
    data: Partial<CreateSchoolDto>
  ): Promise<ApiResponse<School>> =>
    apiClient.patch(`/schools/${id}`, data).then((res) => res.data),

  deleteSchool: (id: string): Promise<ApiResponse<void>> =>
    apiClient.delete(`/schools/${id}`).then((res) => res.data),
};

// Student endpoints
export const studentsApi = {
  getStudents: (params: {
    schoolId: string;
    class?: string;
    stream?: string;
    status?: string;
  }): Promise<ApiResponse<Student[]>> =>
    apiClient.get("/students", { params }).then((res) => res.data),

  createStudent: (data: CreateStudentDto): Promise<ApiResponse<Student>> =>
    apiClient.post("/students", data).then((res) => res.data),

  getStudent: (id: string): Promise<ApiResponse<Student>> =>
    apiClient.get(`/students/${id}`).then((res) => res.data),

  getStudentByLin: (lin: string): Promise<ApiResponse<Student>> =>
    apiClient.get(`/students/lin/${lin}`).then((res) => res.data),

  updateStudent: (
    id: string,
    data: UpdateStudentDto
  ): Promise<ApiResponse<Student>> =>
    apiClient.patch(`/students/${id}`, data).then((res) => res.data),

  deleteStudent: (id: string): Promise<ApiResponse<void>> =>
    apiClient.delete(`/students/${id}`).then((res) => res.data),
};

// Subject endpoints
export const subjectsApi = {
  getSubjects: (params: {
    examLevel: string;
  }): Promise<ApiResponse<Subject[]>> =>
    apiClient.get("/subjects", { params }).then((res) => res.data),

  createSubject: (data: CreateSubjectDto): Promise<ApiResponse<Subject>> =>
    apiClient.post("/subjects", data).then((res) => res.data),

  seedSubjects: (examLevel: string): Promise<ApiResponse<Subject[]>> =>
    apiClient.post("/subjects/seed", { examLevel }).then((res) => res.data),

  getSubject: (id: string): Promise<ApiResponse<Subject>> =>
    apiClient.get(`/subjects/${id}`).then((res) => res.data),

  getSubjectByCode: (code: string): Promise<ApiResponse<Subject>> =>
    apiClient.get(`/subjects/code/${code}`).then((res) => res.data),

  updateSubject: (
    id: string,
    data: Partial<CreateSubjectDto>
  ): Promise<ApiResponse<Subject>> =>
    apiClient.patch(`/subjects/${id}`, data).then((res) => res.data),

  deleteSubject: (id: string): Promise<ApiResponse<void>> =>
    apiClient.delete(`/subjects/${id}`).then((res) => res.data),
};

// Assessment endpoints
export const assessmentsApi = {
  getAssessments: (params: {
    studentId: string;
    examLevel: string;
    subjectId: string;
  }): Promise<ApiResponse<Assessment[]>> =>
    apiClient.get("/assessments", { params }).then((res) => res.data),

  createAssessment: (
    data: CreateAssessmentDto
  ): Promise<ApiResponse<Assessment>> =>
    apiClient.post("/assessments", data).then((res) => res.data),

  getStudentResults: (
    studentId: string,
    examLevel: string
  ): Promise<ApiResponse<Result>> =>
    apiClient
      .get(`/assessments/student/${studentId}/results/${examLevel}`)
      .then((res) => res.data),
};

// Payment endpoints
export const paymentsApi = {
  getPayments: (): Promise<ApiResponse<Payment[]>> =>
    apiClient.get("/payments").then((res) => res.data),

  createPayment: (data: CreatePaymentDto): Promise<ApiResponse<Payment>> =>
    apiClient.post("/payments", data).then((res) => res.data),

  getPayment: (id: string): Promise<ApiResponse<Payment>> =>
    apiClient.get(`/payments/${id}`).then((res) => res.data),

  updatePayment: (
    id: string,
    data: Partial<CreatePaymentDto>
  ): Promise<ApiResponse<Payment>> =>
    apiClient.patch(`/payments/${id}`, data).then((res) => res.data),

  deletePayment: (id: string): Promise<ApiResponse<void>> =>
    apiClient.delete(`/payments/${id}`).then((res) => res.data),

  initializePayment: (
    data: InitializePaymentDto
  ): Promise<ApiResponse<{ reference: string; authorization_url: string }>> =>
    apiClient.post("/payments/initialize", data).then((res) => res.data),

  verifyPayment: (
    reference: string
  ): Promise<ApiResponse<PaymentVerificationResponse>> =>
    apiClient.get(`/payments/verify/${reference}`).then((res) => res.data),
};

// Subscription endpoints
export const subscriptionsApi = {
  getActiveSubscription: (): Promise<ApiResponse<Subscription>> =>
    apiClient.get("/subscriptions/active").then((res) => res.data),

  getSubscriptionPrices: (): Promise<ApiResponse<SubscriptionPrice[]>> =>
    apiClient.get("/subscriptions/prices").then((res) => res.data),

  activateSubscription: (
    id: string,
    paymentReference: string
  ): Promise<ApiResponse<Subscription>> =>
    apiClient
      .patch(`/subscriptions/${id}/activate`, null, {
        params: { paymentReference },
      })
      .then((res) => res.data),
};

// Notification endpoints
export const notificationsApi = {
  getNotifications: (params: {
    category: string;
    status: string;
  }): Promise<ApiResponse<Notification[]>> =>
    apiClient.get("/notifications", { params }).then((res) => res.data),

  markAsRead: (id: string): Promise<ApiResponse<void>> =>
    apiClient.patch(`/notifications/${id}/read`).then((res) => res.data),
};

// Audit endpoints
export const auditApi = {
  getAuditLogs: (params: {
    startDate: string;
    endDate: string;
    userId?: string;
    action?: string;
    entity?: string;
  }): Promise<ApiResponse<AuditLog[]>> =>
    apiClient.get("/audit", { params }).then((res) => res.data),

  exportAuditLogs: (data: ExportAuditLogsDto): Promise<Blob> =>
    apiClient
      .post("/audit/export", data, { responseType: "blob" })
      .then((res) => res.data),
};
