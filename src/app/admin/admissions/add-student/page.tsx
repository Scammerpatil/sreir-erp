"use client";
import { Student } from "@/types/User";
import { useState } from "react";
import axios, { AxiosResponse } from "axios";
import toast from "react-hot-toast";
import SectionTitle from "@/components/SectionTitle";
import Loading from "@/components/Loading";
import { IconCloudUpload } from "@tabler/icons-react";

const Title = ({ title }: { title: string }) => (
  <div className="bg-primary/30 p-4 rounded-t-lg mt-8 mb-0">
    <h3 className="text-lg font-semibold uppercase">{title}</h3>
    <hr />
  </div>
);

const SubTitle = ({ title }: { title: string }) => (
  <h4 className="text-md font-semibold border-b text-center pt-2 bg-primary/20">
    {title}
  </h4>
);

const GridWrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) => <div className={`grid grid-cols-1 ${className} gap-4`}>{children}</div>;

export default function AddStudentPage() {
  const [student, setStudent] = useState<Student>({
    enrollmentNumber: "",
    registrationNumber: "",
    admissionType: "",
    name: "",
    email: "",
    phone: "",
    profileImage: "",
    dateOfBirth: new Date(),
    gender: "",
    birthPlace: "",
    maritalStatus: "",
    nationality: "",
    religion: "",
    category: "",
    subCategory: "",
    aadharNumber: "",
    panNumber: "",
    passportNumber: "",
    address: {
      street: "",
      village: "",
      district: "",
      taluka: "",
      state: "",
      pincode: "",
    },
    parentDetails: {
      father: {
        name: "",
        occupation: "",
        phone: "",
        email: "",
      },
      mother: {
        name: "",
        occupation: "",
        phone: "",
        email: "",
      },
    },
    educationDetails: {
      ssc: {
        schoolName: "",
        board: "",
        yearOfPassing: new Date().getFullYear(),
        percentage: 0.0,
        stream: "",
      },
      hsc: {
        schoolName: "",
        board: "",
        yearOfPassing: new Date().getFullYear(),
        percentage: 0.0,
        stream: "",
      },
      diploma: {
        collegeName: "",
        board: "",
        yearOfPassing: new Date().getFullYear(),
        percentage: 0.0,
        stream: "",
      },
    },
    collegeName:
      "MCT's Sahyadri Valley College of Engineering & Technology, Pune",
    stream: "",
    dateOfAdmission: new Date(),
    currentYear: 1,
    currentSemester: 1,
    expectedYearOfPassing: new Date().getFullYear() + 4,
    feePerYear: 0,
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [profileImage, setProfileImage] = useState<File | null>(null);

  const handleProfileImageChange = (
    folderName: string,
    imageName: string,
    path: string
  ) => {
    if (!student.name) {
      toast.error("Name is required for images");
      return;
    }
    setLoading(true);
    if (profileImage) {
      const file = profileImage;
      if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB");
        return;
      }
      try {
        const imageResponse = axios.postForm("/api/helper/upload-img", {
          file,
          name: imageName,
          folderName: folderName,
        });
        toast.promise(imageResponse, {
          loading: "Uploading Image...",
          success: (data: AxiosResponse) => {
            setStudent({
              ...student,
              [path]: data.data.path,
            });
            return "Image Uploaded Successfully";
          },
          error: (err: unknown) => `This just happened: ${err}`,
        });
      } catch (error) {
        console.error("Error uploading image:", error);
        toast.error("Failed to upload image. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleAddStudent = async (e: React.FormEvent) => {
    setLoading(true);
    try {
      const res = axios.post("/api/admin/students/add-students", { student });
      toast.promise(res, {
        loading: "Adding Student...",
        success: () => {
          return "Student Added Successfully";
        },
        error: "Failed to add student. Please try again.",
      });
    } catch (error) {
      console.log(error);
      toast.error("Failed to add student. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <>
      <SectionTitle title="Add New Student" />
      <div className="rounded-xl shadow max-w-7xl mx-auto px-10">
        <Title title="Student Information" />
        <SubTitle title="Basic Information" />
        <div className="py-4 space-y-5">
          <GridWrapper className="md:grid-cols-2 lg:grid-cols-3">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Name <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Name Of Student"
                required
                value={student.name}
                onChange={(e) =>
                  setStudent({ ...student, name: e.target.value })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Email <span className="text-error">*</span>
              </legend>
              <input
                type="email"
                className="input w-full"
                placeholder="Enter Email Of Student"
                required
                value={student.email}
                onChange={(e) =>
                  setStudent({ ...student, email: e.target.value })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Phone Number <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                required
                placeholder="Enter Phone Number"
                value={student.phone}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    phone:
                      e.target.value.length > 10
                        ? e.target.value.slice(0, 10)
                        : e.target.value,
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Profile Image <span className="text-error">*</span>
              </legend>
              <div className="join">
                <input
                  type="file"
                  className="file-input join-item file-input-bordered w-full"
                  onChange={(e) =>
                    setProfileImage(e.target.files ? e.target.files[0] : null)
                  }
                />
                <button
                  className="btn btn-outline join-item"
                  disabled={!profileImage}
                  type="button"
                  onClick={() =>
                    handleProfileImageChange(
                      "students",
                      student.name,
                      "profileImage"
                    )
                  }
                >
                  <IconCloudUpload size={20} />
                </button>
              </div>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Date of Birth <span className="text-error">*</span>
              </legend>
              <input
                type="date"
                className="input w-full"
                required
                value={student.dateOfBirth.toISOString().split("T")[0]}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    dateOfBirth: new Date(e.target.value),
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Gender <span className="text-error">*</span>
              </legend>
              <select
                className="select w-full"
                value={student.gender}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    gender: e.target.value as any,
                  })
                }
              >
                <option value="">Select Gender</option>
                {["Male", "Female", "Other"].map((gender) => (
                  <option key={gender} value={gender}>
                    {gender}
                  </option>
                ))}
              </select>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Birth Place
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Birth Place"
                value={student.birthPlace}
                onChange={(e) =>
                  setStudent({ ...student, birthPlace: e.target.value })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Marital Status <span className="text-error">*</span>
              </legend>
              <select
                className="select w-full"
                value={student.maritalStatus}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    maritalStatus: e.target.value as any,
                  })
                }
              >
                <option value="">Select Marital Status</option>
                {["Single", "Married", "Divorced", "Widowed"].map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Nationality
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Nationality"
                value={student.nationality}
                onChange={(e) =>
                  setStudent({ ...student, nationality: e.target.value })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Religion
                <span className="text-error">*</span>
              </legend>
              <select
                className="select w-full"
                value={student.religion}
                onChange={(e) =>
                  setStudent({ ...student, religion: e.target.value })
                }
              >
                <option value="">Select Religion</option>
                {[
                  "Hindu",
                  "Muslim",
                  "Christian",
                  "Sikh",
                  "Buddhist",
                  "Jain",
                  "Other",
                ].map((religion) => (
                  <option key={religion} value={religion}>
                    {religion}
                  </option>
                ))}
              </select>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Category
                <span className="text-error">*</span>
              </legend>
              <select
                className="select w-full"
                value={student.category}
                onChange={(e) =>
                  setStudent({ ...student, category: e.target.value as any })
                }
              >
                <option value="">Select Category</option>
                {["General", "OBC", "SC", "ST", "EWS"].map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Sub Category
                <span className="text-error">*</span>
              </legend>
              <select
                className="select w-full"
                value={student.subCategory}
                onChange={(e) =>
                  setStudent({ ...student, subCategory: e.target.value as any })
                }
              >
                <option value="">Select Sub Category</option>
                {[
                  "Open",
                  "VJ/DT-NT(A)",
                  "NT(B)",
                  "NT(C)",
                  "NT(D)",
                  "OBC",
                  "SC",
                  "ST",
                  "EWS",
                ].map((subCategory) => (
                  <option key={subCategory} value={subCategory}>
                    {subCategory}
                  </option>
                ))}
              </select>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Aadhar Number
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Aadhar Number"
                pattern="[0-9]{12}"
                value={student.aadharNumber}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    aadharNumber:
                      e.target.value.length <= 12
                        ? e.target.value
                        : student.aadharNumber,
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                PAN Number
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                placeholder="Enter PAN Number"
                value={student.panNumber}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    panNumber:
                      e.target.value.length <= 10
                        ? e.target.value.toUpperCase()
                        : student.panNumber,
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Passport Number
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Passport Number"
                pattern="[A-Z]{1}[0-9]{7}"
                value={student.passportNumber}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    passportNumber:
                      e.target.value.length <= 8
                        ? e.target.value
                        : student.passportNumber,
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <SubTitle title="Address Information" />
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              Address Line 1<span className="text-error">*</span>
            </legend>
            <textarea
              className="textarea w-full"
              placeholder="Enter Street"
              rows={1}
              value={student.address!.street}
              onChange={(e) =>
                setStudent({
                  ...student,
                  address: { ...student.address, street: e.target.value },
                })
              }
            />
          </fieldset>
          <GridWrapper className="md:grid-cols-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Village
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Village"
                value={student.address!.village}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    address: {
                      ...student.address,
                      village:
                        e.target.value.charAt(0).toUpperCase() +
                        e.target.value.slice(1),
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Taluka
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Taluka"
                value={student.address!.taluka}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    address: {
                      ...student.address,
                      taluka:
                        e.target.value.charAt(0).toUpperCase() +
                        e.target.value.slice(1),
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                District
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter District"
                value={student.address!.district}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    address: {
                      ...student.address,
                      district:
                        e.target.value.charAt(0).toUpperCase() +
                        e.target.value.slice(1),
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                State
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter State"
                value={student.address!.state}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    address: {
                      ...student.address,
                      state:
                        e.target.value.charAt(0).toUpperCase() +
                        e.target.value.slice(1),
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Country
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Country"
                value={student.address!.country || "India"}
                disabled
                onChange={(e) =>
                  setStudent({
                    ...student,
                    address: { ...student.address, country: e.target.value },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Pincode
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Pincode"
                value={student.address!.pincode}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    address: { ...student.address, pincode: e.target.value },
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <Title title="Parent's / Guardian's Information" />
          <SubTitle title="Father's Information" />
          <GridWrapper className="md:grid-cols-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Father's Name</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Father's Name"
                value={student.parentDetails?.father?.name}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    parentDetails: {
                      ...student.parentDetails,
                      father: {
                        ...student.parentDetails?.father!,
                        name: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Father's Occupation</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Father's Occupation"
                value={student.parentDetails?.father?.occupation}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    parentDetails: {
                      ...student.parentDetails,
                      father: {
                        ...student.parentDetails?.father!,
                        occupation: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Father's Phone</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Father's Phone"
                value={student.parentDetails?.father?.phone}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    parentDetails: {
                      ...student.parentDetails,
                      father: {
                        ...student.parentDetails?.father!,
                        phone: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Father's Email</legend>
              <input
                type="email"
                className="input w-full"
                placeholder="Enter Father's Email"
                value={student.parentDetails?.father?.email}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    parentDetails: {
                      ...student.parentDetails,
                      father: {
                        ...student.parentDetails?.father!,
                        email: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <SubTitle title="Mother's Information" />
          <GridWrapper className="md:grid-cols-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Mother's Name</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Mother's Name"
                value={student.parentDetails?.mother?.name}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    parentDetails: {
                      ...student.parentDetails,
                      mother: {
                        ...student.parentDetails?.mother!,
                        name: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Mother's Occupation</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Mother's Occupation"
                value={student.parentDetails?.mother?.occupation}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    parentDetails: {
                      ...student.parentDetails,
                      mother: {
                        ...student.parentDetails?.mother!,
                        occupation: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Mother's Phone</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Mother's Phone"
                value={student.parentDetails?.mother?.phone}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    parentDetails: {
                      ...student.parentDetails,
                      mother: {
                        ...student.parentDetails?.mother!,
                        phone: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Mother's Email</legend>
              <input
                type="email"
                className="input w-full"
                placeholder="Enter Mother's Email"
                value={student.parentDetails?.mother?.email}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    parentDetails: {
                      ...student.parentDetails,
                      mother: {
                        ...student.parentDetails?.mother!,
                        email: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <Title title="Educational Information" />
          <SubTitle title="Secondary School Certificate (SSC)" />
          <GridWrapper className="md:grid-cols-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                School Name
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter School Name"
                value={student.educationDetails?.ssc?.schoolName}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      ssc: {
                        ...student.educationDetails?.ssc!,
                        schoolName: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Board
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Board"
                value={student.educationDetails?.ssc?.board}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      ssc: {
                        ...student.educationDetails?.ssc!,
                        board: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <GridWrapper className="md:grid-cols-3">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Year of Passing
                <span className="text-error">*</span>
              </legend>
              <input
                type="number"
                className="input w-full"
                placeholder="Enter Year of Passing"
                value={student.educationDetails?.ssc?.yearOfPassing || ""}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      ssc: {
                        ...student.educationDetails?.ssc!,
                        yearOfPassing: parseInt(
                          e.target.value.length > 4
                            ? e.target.value.slice(0, 4)
                            : e.target.value
                        ),
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Percentage
                <span className="text-error">*</span>
              </legend>
              <input
                type="number"
                className="input w-full"
                placeholder="Enter Percentage"
                value={student.educationDetails?.ssc?.percentage || ""}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      ssc: {
                        ...student.educationDetails?.ssc!,
                        percentage: parseFloat(e.target.value),
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Stream
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Stream"
                value={student.educationDetails?.ssc?.stream}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      ssc: {
                        ...student.educationDetails?.ssc!,
                        stream: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <SubTitle title="Higher Secondary Certificate (HSC)" />
          <GridWrapper className="md:grid-cols-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">College Name</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter College Name"
                value={student.educationDetails?.hsc?.schoolName}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      hsc: {
                        ...student.educationDetails?.hsc!,
                        schoolName: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Board</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Board"
                value={student.educationDetails?.hsc?.board}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      hsc: {
                        ...student.educationDetails?.hsc!,
                        board: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <GridWrapper className="md:grid-cols-3">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Year of Passing</legend>
              <input
                type="number"
                className="input w-full"
                placeholder="Enter Year of Passing"
                value={student.educationDetails?.hsc?.yearOfPassing || ""}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      hsc: {
                        ...student.educationDetails?.hsc!,
                        yearOfPassing: parseInt(e.target.value),
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Percentage</legend>
              <input
                type="number"
                className="input w-full"
                placeholder="Enter Percentage"
                value={student.educationDetails?.hsc?.percentage || ""}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      hsc: {
                        ...student.educationDetails?.hsc!,
                        percentage: parseFloat(e.target.value),
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Stream</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Stream"
                value={student.educationDetails?.hsc?.stream}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      hsc: {
                        ...student.educationDetails?.hsc!,
                        stream: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <div className="divider">OR</div>
          <SubTitle title="Diploma" />
          <GridWrapper className="md:grid-cols-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">College Name</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter College Name"
                value={student.educationDetails?.diploma?.collegeName}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      diploma: {
                        ...student.educationDetails?.diploma!,
                        collegeName: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Board</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Board"
                value={student.educationDetails?.diploma?.board}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      diploma: {
                        ...student.educationDetails?.diploma!,
                        board: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <GridWrapper className="md:grid-cols-3">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Year of Passing</legend>
              <input
                type="number"
                className="input w-full"
                placeholder="Enter Year of Passing"
                value={student.educationDetails?.diploma?.yearOfPassing || ""}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      diploma: {
                        ...student.educationDetails?.diploma!,
                        yearOfPassing: parseInt(e.target.value),
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Percentage</legend>
              <input
                type="number"
                className="input w-full"
                placeholder="Enter Percentage"
                value={student.educationDetails?.diploma?.percentage || ""}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      diploma: {
                        ...student.educationDetails?.diploma!,
                        percentage: parseFloat(e.target.value),
                      },
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Stream</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Stream"
                value={student.educationDetails?.diploma?.stream}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    educationDetails: {
                      ...student.educationDetails,
                      diploma: {
                        ...student.educationDetails?.diploma!,
                        stream: e.target.value,
                      },
                    },
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <SubTitle title="Graduation" />
          <GridWrapper className="md:grid-cols-3">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                College Name
                <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter College Name"
                value={
                  student.collegeName ||
                  "MCT's Sahyadri Valley College of Engineering & Technology, Pune"
                }
                disabled
                onChange={(e) =>
                  setStudent({
                    ...student,
                    collegeName: e.target.value,
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Stream
                <span className="text-error">*</span>
              </legend>
              <select
                className="select w-full"
                value={student.stream || ""}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    stream: e.target.value,
                  })
                }
              >
                <option value="">Select Stream</option>
                {[
                  "Computer Engineering",
                  "Information Technology",
                  "Electronics and Telecommunication",
                  "Mechanical Engineering",
                  "Civil Engineering",
                  "Electrical Engineering",
                ].map((stream) => (
                  <option key={stream} value={stream}>
                    {stream}
                  </option>
                ))}
              </select>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Admission Type
                <span className="text-error">*</span>
              </legend>
              <select
                className="select w-full"
                value={student.admissionType || ""}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    admissionType: e.target.value as any,
                  })
                }
              >
                <option value="">Select Admission Type</option>
                {["Regular", "Lateral Entry"].map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </fieldset>
          </GridWrapper>
          <GridWrapper className="md:grid-cols-3">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Date of Admission
                <span className="text-error">*</span>
              </legend>
              <input
                type="date"
                className="input w-full"
                value={student.dateOfAdmission.toISOString().split("T")[0]}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    dateOfAdmission: new Date(e.target.value),
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Expected Year of Graduation{" "}
                <span className="text-error">*</span>
              </legend>
              <input
                type="number"
                className="input w-full"
                placeholder="Enter Expected Year of Graduation"
                value={student.expectedYearOfPassing}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    expectedYearOfPassing: parseInt(
                      e.target.value.length > 4
                        ? e.target.value.slice(0, 4)
                        : e.target.value
                    ),
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Current Year
                <span className="text-error">*</span>
              </legend>
              <input
                type="number"
                className="input w-full"
                placeholder="Enter Current Year"
                min={1}
                max={8}
                value={student.currentYear}
                onChange={(e) => {
                  const year = Math.min(Math.max(Number(e.target.value), 1), 8);
                  setStudent({
                    ...student,
                    currentYear: year,
                    currentSemester: year * 2 - 1,
                  });
                }}
              />
            </fieldset>
            {/* <fieldset className="fieldset">
              <legend className="fieldset-legend">Fees Per Year</legend>
              <input
                className="input"
                name="Fees Per Year"
                value={student.feePerYear}
                onChange={(e) =>
                  setStudent({ ...student, feePerYear: Number(e.target.value) })
                }
              />
            </fieldset> */}
          </GridWrapper>
          <button
            className={`btn btn-primary w-full ${loading ? "loading" : ""}`}
            onClick={handleAddStudent}
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Student"}
          </button>
        </div>
      </div>
    </>
  );
}
