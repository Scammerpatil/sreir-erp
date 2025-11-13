"use client";
import { useEffect, useState } from "react";
import { IconExclamationMark, IconEye, IconEyeOff } from "@tabler/icons-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [captcha, setCaptcha] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const [formData, setFormData] = useState({
    emailOrReg: "",
    password: "",
    captchaInput: "",
    role: "",
  });
  const genereateCaptcha = () => {
    const randomCaptcha = Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase();
    setCaptcha(randomCaptcha);
  };
  useEffect(() => {
    genereateCaptcha();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (formData.captchaInput !== captcha) {
        toast.error("Captcha does not match. Please try again.");
        return;
      }
      const res = axios.post("/api/auth/login", {
        emailOrReg: formData.emailOrReg,
        password: formData.password,
        role: formData.role,
      });
      toast.promise(res, {
        loading: "Logging in...",
        success: (data) => {
          router.push(data.data.route);
          return "Login successful!";
        },
        error: "Login failed. Please try again.",
      });
    } catch (error) {
      console.error("Login failed:", error);
      toast.error("Login failed. Please try again.");
    }
  };

  return (
    <div className="grid grid-cols-12 min-h-screen">
      <button
        className="absolute top-4 left-4 p-2 rounded-full bg-white shadow-lg cursor-pointer"
        onClick={() => {
          const modal = document.getElementById(
            "instruction_modal"
          ) as HTMLDialogElement;
          modal.showModal();
        }}
      >
        <IconExclamationMark size={12} color="red" />
      </button>
      <dialog id="instruction_modal" className="modal">
        <button
          className="btn btn-sm btn-circle absolute right-2 top-2"
          onClick={() => {
            const modal = document.getElementById(
              "instruction_modal"
            ) as HTMLDialogElement;
            modal.close();
          }}
        >
          ✕
        </button>
        <div className="modal-box">
          <h3 className="font-bold text-xl">Login Instructions</h3>
          <p className="py-4 text-sm">
            <span className="block mb-2">
              1. For faculties/HOD login, please use your official email ID.
            </span>
            <span className="block mb-2">
              2. For students, use your registration number as the username. If
              it's your first time logging in, your default password will be{" "}
              <strong>Password@123</strong>.
            </span>
            <span className="block mb-2">
              3. For admins, the login credentials are pre-set. For any change
              in credentials, please contact the IT department.
              <br />
              <em className="text-sm text-gray-500 mt-1">
                Note: You cannot log in without these credentials.
              </em>
            </span>
            <span className="block mb-2">
              4. If you encounter any issues with logging in, please contact the
              support team at <strong>support@example.com</strong>.
            </span>
            <span className="block mb-2">
              5. Make sure your password is entered correctly. Passwords are
              case-sensitive.
            </span>
            <span className="block mb-2">
              6. If you've forgotten your password, use the{" "}
              <strong>"Forgot Password"</strong> option to reset it.
            </span>
            <span className="block mb-2">
              7. For further assistance, please refer to the FAQ section or
              reach out to the support team.
            </span>
          </p>
        </div>
      </dialog>

      {/* Left Panel (3 columns) */}
      <div className="col-span-12 md:col-span-4 bg-[#002b46] text-gray-100 p-8 hidden md:flex flex-col justify-center items-center">
        <img
          src="logo.png"
          alt="SREIR's Samarth College of Engineering and Management, Belhe Logo"
        />
        <h1 className="text-4xl font-bold mt-4 text-center text-shadow-lg">
          SREIR's Samarth College of Engineering and Management, Belhe
        </h1>
        <p className="mt-2 text-center text-lg">
          Belhe, Maharashtra - 412 207
          <br />
          <span className="mt-2 text-center text-base">
            Maharashtra Approved By AICTE & Affiliated To Savitribai Phule Pune
            University.
          </span>
        </p>
      </div>

      {/* Right Panel (9 columns) */}
      <div
        className="col-span-12 md:col-span-8 flex justify-center items-center p-8"
        style={{
          backgroundImage: 'url("/bg-image.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-white rounded-2xl bg-opacity-80 p-8 shadow-md w-full max-w-sm border border-t-2 border-[#053769]">
          <img src="/logo.png" alt="Logo" className="mb-4 lg:hidden mx-auto" />
          <h2 className="text-2xl font-semibold mb-6 text-center text-black">
            Login to Your Account
          </h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Email/ Registration Number
              </legend>
              <input
                type="text"
                className="input"
                value={formData.emailOrReg}
                onChange={(e) =>
                  setFormData({ ...formData, emailOrReg: e.target.value })
                }
                placeholder="Enter Email/ Registration Number"
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Password</legend>
              <div className="join">
                <input
                  type={showPassword ? "text" : "password"}
                  className="input join-item"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="Enter Password"
                />
                <button
                  type="button"
                  className="btn btn-neutral join-item px-4 py-2"
                  aria-label="Toggle Password Visibility"
                  onClick={() => {
                    setShowPassword(!showPassword);
                  }}
                >
                  {!showPassword ? (
                    <IconEye size={20} />
                  ) : (
                    <IconEyeOff size={20} />
                  )}
                </button>
              </div>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Role</legend>
              <select
                className="input"
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="hod">HOD</option>
                <option value="faculty">Faculty</option>
                <option value="student">Student</option>
              </select>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Captcha</legend>
              <div className="join">
                <div className="bg-gray-200 text-center px-4 py-1 text-xl font-mono tracking-widest join-item">
                  {captcha}
                </div>
                <button
                  type="button"
                  className="btn btn-neutral join-item px-4 py-2"
                  aria-label="Regenerate Captcha"
                  onClick={genereateCaptcha}
                >
                  &#x21bb;
                </button>
              </div>
              <input
                type="text"
                className="input"
                value={formData.captchaInput}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    captchaInput: e.target.value.toUpperCase(),
                  })
                }
                placeholder="Enter Captcha"
              />
            </fieldset>
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                Remember Me
              </label>
              <a href="#" className="text-sm text-blue-600 hover:underline">
                Forgot Password?
              </a>
            </div>
            <button
              type="submit"
              className="w-full bg-[#053769] text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300 cursor-pointer disabled:opacity-50"
              disabled={
                !formData.emailOrReg ||
                !formData.password ||
                formData.captchaInput !== captcha
              }
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
