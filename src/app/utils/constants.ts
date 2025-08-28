export const USER_ROLES = {
  SUPER_ADMIN: "super_admin",
  ADMIN: "admin",
  TEACHER: "teacher",
  PARENT: "parent",
} as const;

export const SCHOOL_LEVELS = {
  PRIMARY: "primary",
  O_LEVEL: "o_level",
  A_LEVEL: "a_level",
  COMBINED: "combined",
} as const;

export const EXAM_LEVELS = {
  PLE: "ple",
  UCE: "uce",
  UACE: "uace",
} as const;

export const SUBJECT_TYPES = {
  CORE: "core",
  ELECTIVE: "elective",
  OPTIONAL: "optional",
} as const;

export const ASSESSMENT_TYPES = {
  EXAM: "exam",
  TEST: "test",
  QUIZ: "quiz",
  ASSIGNMENT: "assignment",
  PROJECT: "project",
} as const;

export const STUDENT_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  GRADUATED: "graduated",
  TRANSFERRED: "transferred",
} as const;

export const PAYMENT_PROVIDERS = {
  PAYSTACK: "paystack",
  FLUTTERWAVE: "flutterwave",
  MOBILE_MONEY: "mobile_money",
} as const;

export const PAYMENT_TYPES = {
  SUBSCRIPTION: "subscription",
  ONE_TIME: "one_time",
} as const;

export const PAYMENT_STATUS = {
  PENDING: "pending",
  COMPLETED: "completed",
  FAILED: "failed",
  REFUNDED: "refunded",
} as const;

export const SUBSCRIPTION_PLANS = {
  STANDARD: "standard",
  PRO: "pro",
  ENTERPRISE: "enterprise",
} as const;

export const SUBSCRIPTION_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  CANCELLED: "cancelled",
  EXPIRED: "expired",
} as const;

export const NOTIFICATION_STATUS = {
  UNREAD: "unread",
  READ: "read",
} as const;

export const EXPORT_FORMATS = {
  CSV: "csv",
  PDF: "pdf",
} as const;
