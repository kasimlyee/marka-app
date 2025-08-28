import { z } from "zod";
import { USER_ROLES, SUBSCRIPTION_PLANS, SCHOOL_LEVELS, EXAM_LEVELS, SUBJECT_TYPES, ASSESSMENT_TYPES, STUDENT_STATUS } from "./constants";

// Auth validations
export const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

export const registerSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  firstName: z.string().min(2, { message: "First name must be at least 2 characters" }),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters" }),
  role: z.enum([USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.TEACHER, USER_ROLES.PARENT]),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, { message: "Password must be at least 6 characters" }),
  newPassword: z.string().min(6, { message: "Password must be at least 6 characters" }),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// User validations
export const createUserSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  firstName: z.string().min(2, { message: "First name must be at least 2 characters" }),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters" }),
  phone: z.string().optional(),
  role: z.enum([USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.TEACHER, USER_ROLES.PARENT]),
});

export const updateUserSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }).optional(),
  firstName: z.string().min(2, { message: "First name must be at least 2 characters" }).optional(),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters" }).optional(),
  phone: z.string().optional(),
  role: z.enum([USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.TEACHER, USER_ROLES.PARENT]).optional(),
});

// Tenant validations
export const createTenantSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  subdomain: z.string().min(2, { message: "Subdomain must be at least 2 characters" }),
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: "Subdomain can only contain lowercase letters, numbers, and hyphens" }),
  plan: z.enum([SUBSCRIPTION_PLANS.STANDARD, SUBSCRIPTION_PLANS.PRO, SUBSCRIPTION_PLANS.ENTERPRISE]),
  contactEmail: z.string().email({ message: "Invalid email address" }).optional(),
  contactPhone: z.string().optional(),
  logoUrl: z.string().url({ message: "Invalid URL" }).optional(),
  primaryColor: z.string().optional(),
  secondaryColor: z.string().optional(),
});

// School validations
export const createSchoolSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  level: z.enum([SCHOOL_LEVELS.PRIMARY, SCHOOL_LEVELS.O_LEVEL, SCHOOL_LEVELS.A_LEVEL, SCHOOL_LEVELS.COMBINED]),
  code: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email({ message: "Invalid email address" }).optional(),
  logoUrl: z.string().url({ message: "Invalid URL" }).optional(),
});

// Student validations
export const createStudentSchema = z.object({
  firstName: z.string().min(2, { message: "First name must be at least 2 characters" }),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters" }),
  gender: z.enum(["male", "female", "other"]).optional(),
  dateOfBirth: z.string().optional(),
  class: z.string().optional(),
  stream: z.string().optional(),
  status: z.enum([STUDENT_STATUS.ACTIVE, STUDENT_STATUS.INACTIVE, STUDENT_STATUS.GRADUATED, STUDENT_STATUS.TRANSFERRED]),
  schoolId: z.string().optional(),
  parentName: z.string().optional(),
  parentPhone: z.string().optional(),
  parentEmail: z.string().email({ message: "Invalid email address" }).optional(),
  photoUrl: z.string().url({ message: "Invalid URL" }).optional(),
  lin: z.string().optional(),
});

export const updateStudentSchema = z.object({
  firstName: z.string().min(2, { message: "First name must be at least 2 characters" }).optional(),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters" }).optional(),
  gender: z.enum(["male", "female", "other"]).optional(),
  dateOfBirth: z.string().optional(),
  class: z.string().optional(),
  stream: z.string().optional(),
  status: z.enum([STUDENT_STATUS.ACTIVE, STUDENT_STATUS.INACTIVE, STUDENT_STATUS.GRADUATED, STUDENT_STATUS.TRANSFERRED]).optional(),
  parentName: z.string().optional(),
  parentPhone: z.string().optional(),
  parentEmail: z.string().email({ message: "Invalid email address" }).optional(),
  photoUrl: z.string().url({ message: "Invalid URL" }).optional(),
  lin: z.string().optional(),
});

// Subject validations
export const createSubjectSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  code: z.string().min(2, { message: "Code must be at least 2 characters" }),
  type: z.enum([SUBJECT_TYPES.CORE, SUBJECT_TYPES.ELECTIVE, SUBJECT_TYPES.OPTIONAL]),
  examLevel: z.enum([EXAM_LEVELS.PLE, EXAM_LEVELS.UCE, EXAM_LEVELS.UACE]),
  isCompulsory: z.boolean(),
});

// Assessment validations
export const createAssessmentSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  type: z.enum([ASSESSMENT_TYPES.EXAM, ASSESSMENT_TYPES.TEST, ASSESSMENT_TYPES.QUIZ, ASSESSMENT_TYPES.ASSIGNMENT, ASSESSMENT_TYPES.PROJECT]),
  examLevel: z.enum([EXAM_LEVELS.PLE, EXAM_LEVELS.UCE, EXAM_LEVELS.UACE]),
  caScore: z.number().min(0).max(100).optional(),
  examScore: z.number().min(0).max(100).optional(),
  studentId: z.string(),
  subjectId: z.string(),
}).refine(data => data.caScore !== undefined || data.examScore !== undefined, {
  message: "Either CA score or exam score must be provided",
  path: ["caScore"],
});

// Payment validations
export const createPaymentSchema = z.object({
  provider: z.enum(["paystack", "flutterwave", "mobile_money"]),
  type: z.enum(["subscription", "one_time"]),
  amount: z.number().min(1, { message: "Amount must be greater than 0" }),
  currency: z.string().default("UGX"),
});

export const initializePaymentSchema = z.object({
  amount: z.number().min(1, { message: "Amount must be greater than 0" }),
  email: z.string().email({ message: "Invalid email address" }),
  callbackUrl: z.string().url({ message: "Invalid URL" }).optional(),
});

// Notification validations
export const createNotificationSchema = z.object({
  title: z.string().min(2, { message: "Title must be at least 2 characters" }),
  message: z.string().min(2, { message: "Message must be at least 2 characters" }),
  category: z.string().min(2, { message: "Category must be at least 2 characters" }),
  userId: z.string(),
});

// Export types
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type CreateTenantInput = z.infer<typeof createTenantSchema>;
export type CreateSchoolInput = z.infer<typeof createSchoolSchema>;
export type CreateStudentInput = z.infer<typeof createStudentSchema>;
export type UpdateStudentInput = z.infer<typeof updateStudentSchema>;
export type CreateSubjectInput = z.infer<typeof createSubjectSchema>;
export type CreateAssessmentInput = z.infer<typeof createAssessmentSchema>;
export type CreatePaymentInput = z.infer<typeof createPaymentSchema>;
export type InitializePaymentInput = z.infer<typeof initializePaymentSchema>;
export type CreateNotificationInput = z.infer<typeof createNotificationSchema>;