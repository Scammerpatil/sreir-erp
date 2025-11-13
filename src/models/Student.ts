import mongoose, { Schema } from "mongoose";

const subjectSchema = new Schema({
  courseId: {
    type: Schema.Types.ObjectId,
    ref: "Courses",
    required: true,
  },
  internalMarks: {
    type: Number,
    required: true,
  },
  externalMarks: {
    type: Number,
    required: true,
  },
  totalMarks: {
    type: Number,
    required: true,
  },
});

const semesterSchema = new Schema({
  semesterNumber: {
    type: Number,
    required: true,
  },
  subjects: [subjectSchema],
});

const transactionSchema = new Schema({
  transactionDate: {
    type: Date,
    required: true,
    default: Date.now,
  },
  paidAmount: {
    type: Number,
    required: true,
  },
  transactionType: {
    type: String,
    required: true,
    enum: ["credit", "debit", "DD", "Cash"],
  },
});

const feeDetailsSchema = new Schema({
  feePerYear: {
    type: Number,
    required: true,
  },
  outstandingFee: {
    type: Number,
    default: 0,
  },
  transactions: [transactionSchema],
});

const StudentSchema = new Schema(
  {
    enrollmentNumber: {
      type: String,
      required: true,
      unique: true,
    },
    registrationNumber: {
      type: String,
      required: true,
      unique: true,
    },
    admissionType: {
      type: String,
      required: true,
      enum: ["Regular", "Lateral"],
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      match: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      match: /^[0-9]{10}$/,
    },
    profileImage: {
      type: String,
      required: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female", "Other"],
    },
    birthPlace: {
      type: String,
      required: true,
    },
    maritalStatus: {
      type: String,
      required: true,
      enum: ["Single", "Married", "Divorced", "Widowed"],
    },
    nationality: {
      type: String,
      required: true,
    },
    religion: {
      type: String,
      required: true,
      enum: [
        "Hindu",
        "Muslim",
        "Christian",
        "Sikh",
        "Buddhist",
        "Jain",
        "Other",
      ],
    },
    category: {
      type: String,
      required: true,
      enum: ["General", "OBC", "SC", "ST", "EWS"],
    },
    subCategory: {
      type: String,
      required: true,
      enum: [
        "Open",
        "VJ/DT-NT(A)",
        "NT(B)",
        "NT(C)",
        "NT(D)",
        "OBC",
        "SC",
        "ST",
        "EWS",
      ],
    },
    aadharNumber: {
      type: String,
      required: false,
      match: /(^$|^[0-9]{12}$)/,
      default: null,
    },
    panNumber: {
      type: String,
      required: false,
      match: /(^$|^[A-Z]{5}[0-9]{4}[A-Z]{1}$)/,
      default: null,
    },
    passportNumber: {
      type: String,
      required: false,
      match: /(^$|^[A-Z]{1}[0-9]{7}$)/,
      default: null,
    },
    role: {
      type: String,
      default: "student",
    },
    address: {
      street: { type: String, required: false },
      village: { type: String, required: false },
      taluka: { type: String, required: false },
      district: { type: String, required: false },
      state: { type: String, required: false },
      country: { type: String, required: false },
      pincode: { type: String, required: false, match: /^[0-9]{6}$/ },
    },
    parentDetails: {
      father: {
        name: { type: String, required: false },
        phone: { type: String, required: false },
        email: { type: String, required: false },
        occupation: { type: String, required: false },
      },
      mother: {
        name: { type: String, required: false },
        phone: { type: String, required: false },
        email: { type: String, required: false },
        occupation: { type: String, required: false },
      },
    },
    collegeName: {
      type: String,
      required: false,
      default: "Sahyadri Valley College of Engineering & Technology, Pune",
    },
    stream: {
      type: String,
      required: true,
      enum: [
        "Computer Engineering",
        "Information Technology",
        "Electronics and Telecommunication",
        "Mechanical Engineering",
        "Civil Engineering",
        "Electrical Engineering",
      ],
    },
    dateOfAdmission: { type: Date, default: Date.now, required: true },
    expectedYearOfPassing: { type: String, required: true },
    currentYear: { type: Number, required: true, default: 1 },
    currentSemester: { type: Number, required: true, default: 1 },
    semesterDetails: {
      type: [semesterSchema],
      required: false,
    },
    educationalDetails: {
      ssc: {
        schoolName: { type: String, required: false },
        board: { type: String, required: false },
        yearOfPassing: { type: Number, required: false },
        percentage: { type: Number, required: false },
        stream: { type: String, required: false },
      },
      hsc: {
        schoolName: { type: String, required: false },
        board: { type: String, required: false },
        yearOfPassing: { type: Number, required: false },
        percentage: { type: Number, required: false },
        stream: { type: String, required: false },
      },
      diploma: {
        collegeName: { type: String, required: false },
        board: { type: String, required: false },
        yearOfPassing: { type: Number, required: false },
        percentage: { type: Number, required: false },
        stream: { type: String, required: false },
      },
    },
    feeDetails: {
      type: feeDetailsSchema,
      required: false,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Student =
  mongoose.models.Student || mongoose.model("Student", StudentSchema);
StudentSchema.index({ stream: 1 });
StudentSchema.index({ currentYear: 1 });
StudentSchema.index({ currentSemester: 1 });
export default Student;
