'use client';
import { Button, Input, validateResetPasswordForm, ResetPasswordErrors, Eye, EyeOff } from "@/app/routes/page";
import React, { useState } from "react";

export default function ResetPasswordPage() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<ResetPasswordErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [touched, setTouched] = useState({
    newPassword: false,
    confirmPassword: false,
  });

  const renderError = (field: keyof ResetPasswordErrors) =>
    touched[field] && errors[field] && <p className="text-red-600 text-xs mt-1">{errors[field]}</p>;

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateResetPasswordForm({ newPassword, confirmPassword }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ newPassword: true, confirmPassword: true });

    const errs = validateResetPasswordForm({ newPassword, confirmPassword });
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      console.log("✅ Valid form:", { newPassword, confirmPassword });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-200">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow">
        <h2 className="text-xl font-semibold text-center">Reset Password</h2>

        <form className="space-y-4" onSubmit={handleSubmit} autoComplete="off">
          <div>
            <label className="block text-sm font-medium mb-1"> New Password <span className="text-red-500">*</span> </label>
            <div className="relative">
              <Input type={showPassword ? "text" : "password"} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} onBlur={() => handleBlur("newPassword")} placeholder="********"
                className={`pr-10 ${touched.newPassword ? errors.newPassword ? "border-red-500" : confirmPassword && newPassword === confirmPassword ? "border-green-500" : "" : ""
                  }`}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {renderError("newPassword")}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1"> Confirm Password <span className="text-red-500">*</span> </label>
            <div className="relative">
              <Input type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} onBlur={() => handleBlur("confirmPassword")} placeholder="********"
                className={`pr-10 ${touched.confirmPassword ? errors.confirmPassword ? "border-red-500" : newPassword && confirmPassword && newPassword === confirmPassword ? "border-green-500" : "" : ""
                  }`}
              />
              <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {renderError("confirmPassword")}
          </div>

          <Button type="submit" className="w-full hover:cursor-pointer"> Submit </Button>
        </form>
      </div>
    </div>
  );
}
