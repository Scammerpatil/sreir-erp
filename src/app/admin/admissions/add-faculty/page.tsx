"use client";
import { useState } from "react";
import { Faculty } from "@/types/User";
import toast from "react-hot-toast";
import axios, { AxiosResponse } from "axios";
import SectionTitle from "@/components/SectionTitle";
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

export default function AddFacultyPage() {
  const [loading, setLoading] = useState(false);
  const [faculty, setFaculty] = useState<Partial<Faculty>>({
    facultyId: new Date().getTime().toString(),
    name: "",
    email: "",
    phone: "",
    profileImage: "",
    department: "",
    designation: "Assistant Professor",
    qualification: [],
    experience: "",
    blog: "",
    areaOfExpertise: [],
    subjectsTaught: [],
    assignedClasses: [],
    dateOfJoining: new Date(),
    address: {
      street: "",
      village: "",
      taluka: "",
      district: "",
      state: "",
      country: "India",
      pincode: "",
    },
    password: "",
  });
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const handleProfileImageChange = (
    folderName: string,
    imageName: string,
    path: string
  ) => {
    if (!faculty.name) {
      toast.error("Name is required for images");
      return;
    }
    if (profileImage) {
      const file = profileImage;
      if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB");
        return;
      }
      const imageResponse = axios.postForm("/api/helper/upload-img", {
        file,
        name: imageName,
        folderName: folderName,
      });
      toast.promise(imageResponse, {
        loading: "Uploading Image...",
        success: (data: AxiosResponse) => {
          setFaculty({
            ...faculty,
            [path]: data.data.path,
          });
          return "Image Uploaded Successfully";
        },
        error: (err: unknown) => `This just happened: ${err}`,
      });
    }
  };
  const handleAddFaculty = async () => {
    if (
      !faculty.name ||
      !faculty.email ||
      !faculty.phone ||
      !faculty.profileImage ||
      !faculty.department ||
      !faculty.designation ||
      faculty.qualification?.length === 0 ||
      !faculty.experience ||
      faculty.areaOfExpertise?.length === 0 ||
      !faculty.address?.street ||
      !faculty.address?.village ||
      !faculty.address?.taluka ||
      !faculty.address?.district ||
      !faculty.address?.state ||
      !faculty.address?.country ||
      !faculty.address?.pincode
    ) {
      toast.error("Please fill all required fields");
      toast.error(
        `Remaining Fields:
      ${!faculty.name ? "Name, " : ""}
      ${!faculty.email ? "Email, " : ""}` +
          `${!faculty.phone ? "Phone, " : ""}` +
          `${!faculty.profileImage ? "Profile Image, " : ""}` +
          `${!faculty.department ? "Department, " : ""}` +
          `${!faculty.designation ? "Designation, " : ""}` +
          `${faculty.qualification?.length === 0 ? "Qualification, " : ""}` +
          `${!faculty.experience ? "Experience, " : ""}` +
          `${
            faculty.areaOfExpertise?.length === 0 ? "Area of Expertise, " : ""
          }` +
          `${!faculty.address?.street ? "Street, " : ""}` +
          `${!faculty.address?.village ? "Village, " : ""}` +
          `${!faculty.address?.taluka ? "Taluka, " : ""}` +
          `${!faculty.address?.district ? "District, " : ""}` +
          `${!faculty.address?.state ? "State, " : ""}` +
          `${!faculty.address?.country ? "Country, " : ""}` +
          `${!faculty.address?.pincode ? "Pincode, " : ""}
        `
      );
      return;
    }
    try {
      setLoading(true);
      const res = axios.post("/api/admin/faculty/add-faculty", { faculty });
      toast.promise(res, {
        loading: "Adding Faculty...",
        success: () => {
          window.location.reload();
          return "Faculty Added Successfully";
        },
        error: (err: unknown) => `This just happened: ${err}`,
      });
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <SectionTitle title="Add New Faculty/HOD" />
      <div className="rounded-xl shadow max-w-7xl mx-auto px-10">
        <Title title="Faculty/HOD Information" />
        <SubTitle title="Basic Information" />
        <div className="py-4 space-y-5">
          <p className="text-center">
            <strong>Faculty ID:</strong> {faculty.facultyId}
          </p>
          <GridWrapper className="lg:grid-cols-3">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Designation <span className="text-error">*</span>
              </legend>
              <select
                className="select w-full"
                value={faculty.designation}
                onChange={(e) =>
                  setFaculty({ ...faculty, designation: e.target.value })
                }
              >
                {["Assistant Professor", "HOD"].map((designation) => (
                  <option key={designation} value={designation}>
                    {designation}
                  </option>
                ))}
              </select>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Name <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder={`Enter ${faculty.designation} Name`}
                value={faculty.name}
                onChange={(e) =>
                  setFaculty({ ...faculty, name: e.target.value })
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
                placeholder={`Enter ${faculty.designation} Email`}
                value={faculty.email}
                onChange={(e) =>
                  setFaculty({ ...faculty, email: e.target.value })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Phone <span className="text-error">*</span>
              </legend>
              <input
                type="tel"
                className="input w-full"
                placeholder={`Enter ${faculty.designation} Phone Number`}
                value={faculty.phone}
                onChange={(e) =>
                  setFaculty({ ...faculty, phone: e.target.value })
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
                  className="file-input file-input-bordered join-item w-full"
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
                      "faculties",
                      faculty.name!,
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
                Department <span className="text-error">*</span>
              </legend>
              <select
                className="select w-full"
                value={faculty.department}
                onChange={(e) =>
                  setFaculty({ ...faculty, department: e.target.value })
                }
              >
                <option value="" disabled>
                  Select Department
                </option>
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
                Qualification <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder={`Enter ${faculty.designation} Qualification`}
                value={faculty.qualification}
                onChange={(e) =>
                  setFaculty({
                    ...faculty,
                    qualification: e.target.value.split(","),
                  })
                }
              />
              <p className="label">
                Multiple fields can be added by separating with commas
              </p>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Experience <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder={`Enter ${faculty.designation} Experience`}
                value={faculty.experience}
                onChange={(e) =>
                  setFaculty({ ...faculty, experience: e.target.value })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Area of Expertise <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input w-full"
                placeholder={`Enter ${faculty.designation} Area of Expertise`}
                value={faculty.areaOfExpertise}
                onChange={(e) =>
                  setFaculty({
                    ...faculty,
                    areaOfExpertise: e.target.value.split(","),
                  })
                }
              />
              <p className="label">
                Multiple Areas can be added by separating with commas
              </p>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Blog</legend>
              <input
                type="text"
                className="input w-full"
                placeholder={`Enter ${faculty.designation} Blog`}
                value={faculty.blog}
                onChange={(e) =>
                  setFaculty({ ...faculty, blog: e.target.value })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Subjects Taught</legend>
              <input
                type="text"
                className="input w-full"
                placeholder={`Enter ${faculty.designation} Subjects Taught`}
                value={faculty.subjectsTaught}
                onChange={(e) =>
                  setFaculty({
                    ...faculty,
                    subjectsTaught: e.target.value.split(","),
                  })
                }
              />
              <p className="label">
                Multiple Subjects can be added by separating with commas
              </p>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Date of Joining</legend>
              <input
                type="date"
                className="input w-full"
                value={faculty.dateOfJoining!.toISOString().split("T")[0]}
                onChange={(e) =>
                  setFaculty({
                    ...faculty,
                    dateOfJoining: new Date(e.target.value),
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <SubTitle title="Address Information" />
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Address Line 1</legend>
            <textarea
              className="textarea w-full"
              placeholder="Enter Street"
              rows={1}
              value={faculty.address!.street}
              onChange={(e) =>
                setFaculty({
                  ...faculty,
                  address: { ...faculty.address, street: e.target.value },
                })
              }
            />
          </fieldset>
          <GridWrapper className="md:grid-cols-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Village</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Village"
                value={faculty.address!.village}
                onChange={(e) =>
                  setFaculty({
                    ...faculty,
                    address: {
                      ...faculty.address,
                      village:
                        e.target.value.charAt(0).toUpperCase() +
                        e.target.value.slice(1),
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Taluka</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Taluka"
                value={faculty.address!.taluka}
                onChange={(e) =>
                  setFaculty({
                    ...faculty,
                    address: {
                      ...faculty.address,
                      taluka:
                        e.target.value.charAt(0).toUpperCase() +
                        e.target.value.slice(1),
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">District</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter District"
                value={faculty.address!.district}
                onChange={(e) =>
                  setFaculty({
                    ...faculty,
                    address: {
                      ...faculty.address,
                      district:
                        e.target.value.charAt(0).toUpperCase() +
                        e.target.value.slice(1),
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">State</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter State"
                value={faculty.address!.state}
                onChange={(e) =>
                  setFaculty({
                    ...faculty,
                    address: {
                      ...faculty.address,
                      state:
                        e.target.value.charAt(0).toUpperCase() +
                        e.target.value.slice(1),
                    },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Country</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Country"
                value={faculty.address!.country || "India"}
                disabled
                onChange={(e) =>
                  setFaculty({
                    ...faculty,
                    address: { ...faculty.address, country: e.target.value },
                  })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Pincode</legend>
              <input
                type="text"
                className="input w-full"
                placeholder="Enter Pincode"
                value={faculty.address!.pincode}
                onChange={(e) =>
                  setFaculty({
                    ...faculty,
                    address: { ...faculty.address, pincode: e.target.value },
                  })
                }
              />
            </fieldset>
          </GridWrapper>
          <button
            className={`btn btn-primary ${
              loading ? "loading" : ""
            } w-full mt-6`}
            onClick={handleAddFaculty}
            disabled={loading}
          >
            {loading ? "Adding..." : `Add ${faculty.designation}`}
          </button>
        </div>
      </div>
    </>
  );
}
