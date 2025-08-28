// Authentication & Users
export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: "super_admin" | "admin" | "teacher" | "parent";
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenDto {
  refreshToken: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: "super_admin" | "admin" | "teacher" | "parent";
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: "super_admin" | "admin" | "teacher" | "parent";
}

export interface UpdateUserDto {
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  role?: "super_admin" | "admin" | "teacher" | "parent";
}

export interface ChangePasswordDto {
  currentPassword: string;
  newPassword: string;
}

// Tenants & Schools
export interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  plan: "standard" | "pro" | "enterprise";
  contactEmail?: string;
  contactPhone?: string;
  logoUrl?: string;
  primaryColor?: string;
  secondaryColor?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTenantDto {
  name: string;
  subdomain: string;
  plan: "standard" | "pro" | "enterprise";
  contactEmail?: string;
  contactPhone?: string;
  logoUrl?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

export interface School {
  id: string;
  name: string;
  level: "primary" | "o_level" | "a_level" | "combined";
  code?: string;
  address?: string;
  phone?: string;
  email?: string;
  logoUrl?: string;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSchoolDto {
  name: string;
  level: "primary" | "o_level" | "a_level" | "combined";
  code?: string;
  address?: string;
  phone?: string;
  email?: string;
  logoUrl?: string;
}

// Students
export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  gender?: "male" | "female" | "other";
  dateOfBirth?: string;
  class?: string;
  stream?: string;
  status: "active" | "inactive" | "graduated" | "transferred";
  schoolId: string;
  parentName?: string;
  parentPhone?: string;
  parentEmail?: string;
  photoUrl?: string;
  lin?: string; // Learner Identification Number
  createdAt: string;
  updatedAt: string;
}

export interface CreateStudentDto {
  firstName: string;
  lastName: string;
  gender?: "male" | "female" | "other";
  dateOfBirth?: string;
  class?: string;
  stream?: string;
  status: "active" | "inactive" | "graduated" | "transferred";
  schoolId?: string;
  parentName?: string;
  parentPhone?: string;
  parentEmail?: string;
  photoUrl?: string;
  lin?: string;
}

export interface UpdateStudentDto {
  firstName?: string;
  lastName?: string;
  gender?: "male" | "female" | "other";
  dateOfBirth?: string;
  class?: string;
  stream?: string;
  status?: "active" | "inactive" | "graduated" | "transferred";
  parentName?: string;
  parentPhone?: string;
  parentEmail?: string;
  photoUrl?: string;
  lin?: string;
}

// Subjects
export interface Subject {
  id: string;
  name: string;
  code: string;
  type: "core" | "elective" | "optional";
  examLevel: "ple" | "uce" | "uace";
  isCompulsory: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSubjectDto {
  name: string;
  code: string;
  type: "core" | "elective" | "optional";
  examLevel: "ple" | "uce" | "uace";
  isCompulsory: boolean;
}

// Assessments
export interface Assessment {
  id: string;
  name: string;
  type: "exam" | "test" | "quiz" | "assignment" | "project";
  examLevel: "ple" | "uce" | "uace";
  caScore?: number;
  examScore?: number;
  studentId: string;
  subjectId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAssessmentDto {
  name: string;
  type: "exam" | "test" | "quiz" | "assignment" | "project";
  examLevel: "ple" | "uce" | "uace";
  caScore?: number;
  examScore?: number;
  studentId: string;
  subjectId: string;
}

// Results
export interface Result {
  studentId: string;
  examLevel: "ple" | "uce" | "uace";
  subjects: {
    subjectId: string;
    subjectName: string;
    subjectCode: string;
    caScore: number;
    examScore: number;
    totalScore: number;
    grade: string;
    points: number;
  }[];
  aggregate?: number;
  division?: string;
  rank?: number;
  totalMarks?: number;
  averageMarks?: number;
}

// Payments & Subscriptions
export interface Payment {
  id: string;
  provider: "paystack" | "flutterwave" | "mobile_money";
  type: "subscription" | "one_time";
  amount: number;
  currency: string;
  status: "pending" | "completed" | "failed" | "refunded";
  reference: string;
  tenantId: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePaymentDto {
  provider: "paystack" | "flutterwave" | "mobile_money";
  type: "subscription" | "one_time";
  amount: number;
  currency?: string;
}

export interface InitializePaymentDto {
  amount: number;
  email: string;
  callbackUrl?: string;
}

export interface PaymentVerificationResponse {
  status: boolean;
  message: string;
  data: {
    id: number;
    domain: string;
    status: string;
    reference: string;
    amount: number;
    message: string;
    gateway_response: string;
    paid_at: string;
    created_at: string;
    channel: string;
    currency: string;
    ip_address: string;
    metadata: any;
  };
}

export interface Subscription {
  id: string;
  plan: "standard" | "pro" | "enterprise";
  status: "active" | "inactive" | "cancelled" | "expired";
  startDate: string;
  endDate: string;
  tenantId: string;
  paymentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionPrice {
  id: string;
  plan: "standard" | "pro" | "enterprise";
  amount: number;
  currency: string;
  interval: "monthly" | "quarterly" | "annually";
  features: string[];
}

// Notifications & Audit
export interface Notification {
  id: string;
  title: string;
  message: string;
  category: string;
  status: "unread" | "read";
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entity: string;
  entityId: string;
  oldValues?: Record<string, any>;
  newValues?: Record<string, any>;
  ipAddress: string;
  userAgent: string;
  createdAt: string;
}

export interface ExportAuditLogsDto {
  startDate: string;
  endDate: string;
  userId?: string;
  action?: string;
  entity?: string;
  format: "csv" | "pdf";
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: "success" | "error";
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  message?: string;
  status: "success" | "error";
}
