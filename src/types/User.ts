import { JSX } from "react";

export interface Address {
  street?: string;
  village?: string;
  taluka?: string;
  district?: string;
  state?: string;
  country?: string;
  pincode?: string;
}

export interface Faculty {
  _id?: string;
  facultyId: string;
  name: string;
  email: string;
  phone: string;
  profileImage: string;
  role?: "faculty";
  department: string;
  designation: string;
  qualification: string[];
  experience: string;
  areaOfExpertise: string[];
  blog?: string;
  subjectsTaught?: string[];
  assignedClasses?: string[];
  dateOfJoining: Date;
  address?: Address;
  password: string;
}

export interface HOD {
  _id?: string;
  hodId: string;
  name: string;
  email: string;
  phone: string;
  profileImage: string;
  role?: "hod";
  department: string;
  designation: string;
  qualification: string[];
  experience: string;
  areaOfExpertise: string[];
  blog?: string;
  subjectsTaught: string[];
  assignedClasses: string[];
  dateOfJoining: Date;
  address?: Address;
  password: string;
}

export interface Subject {
  courseId: Course;
  internalMarks: string;
  externalMarks: string;
  totalMarks: string;
}

export interface Semester {
  semesterNumber: string;
  subjects: Subject[];
}

interface EducationDetails {
  ssc?: {
    schoolName: string;
    board: string;
    yearOfPassing: number;
    percentage: number;
    stream: string;
  };
  hsc?: {
    schoolName: string;
    board: string;
    yearOfPassing: number;
    percentage: number;
    stream: string;
  };
  diploma?: {
    collegeName: string;
    board: string;
    yearOfPassing: number;
    percentage: number;
    stream: string;
  };
}

interface ParentDetails {
  father?: {
    name: string;
    phone: string;
    email: string;
    occupation: string;
  };
  mother?: {
    name: string;
    phone: string;
    email: string;
    occupation: string;
  };
}

interface TransactionDetails {
  transactionDate: Date;
  paidAmount: number;
  outstandingAmount: number;
  transactionType: string;
  paymentMethod: string;
}

interface FeeDetails {
  feePerYear: number;
  outstandingFee: number;
  transactions: TransactionDetails[];
}

export interface Student {
  _id?: string;
  enrollmentNumber: string;
  registrationNumber: string;
  admissionType: string;
  name: string;
  email: string;
  phone: string;
  profileImage: string;
  role?: "student";
  dateOfBirth: Date;
  gender: string;
  birthPlace?: string;
  maritalStatus?: string;
  nationality?: string;
  religion?: string;
  category?: string;
  subCategory?: string;
  aadharNumber?: string;
  panNumber?: string;
  passportNumber?: string;
  address?: Address;
  parentDetails?: ParentDetails;
  collegeName: string;
  stream: string;
  dateOfAdmission: Date;
  currentYear: number;
  currentSemester: number;
  expectedYearOfPassing: number;
  semesterDetails?: Semester[];
  educationDetails: EducationDetails;
  feePerYear: number;
  password: string;
  feeDetails?: FeeDetails;
}

export interface Course {
  _id?: string;
  name: string;
  code: string;
  facultyId?: Faculty;
  credits: number;
  startDate: Date;
  endDate: Date;
  department?: string;
}

export interface Notice {
  _id?: string;
  title: string;
  content: string;
  author: string;
  date?: Date;
  image: string;
  tags: string[];
}

export interface Exam {
  _id?: string;
  title: string;
  department: string;
  semester: string;
  course: Course;
  questions: {
    question: string;
    marks: number;
  }[];
  date: Date;
  faculty: Faculty;
  isApproved?: boolean;
}

export type SideNavItem = {
  title: string;
  path: string;
  icon?: JSX.Element;
  submenu?: boolean;
  subMenuItems?: SideNavItem[];
};

export type Attendance = {
  courseId: Course;
  studentId: Student;
  date: Date;
  status: "present" | "absent";
};

export interface Resource {
  _id?: string;
  type: string;
  title: string;
  authors: {
    name: string;
    bio?: string;
    birthDate?: Date;
    nationality?: string;
  }[];
  description?: string;
  publishedYear?: number;
  categories?: string[];
  isbn?: string;
  fileUrl?: string;
  coverImage?: string;
  createdAt?: Date;
}
