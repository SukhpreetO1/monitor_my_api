'use client';
import { Button, Input, Link, LOGIN, validateForgotPasswordForm, ForgotPasswordErrors } from "@/app/routes/page";
import React, { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<ForgotPasswordErrors>({});
  const [touched, setTouched] = useState({
    email: false,
  });

  const renderError = (field: keyof ForgotPasswordErrors) =>
    touched[field] && errors[field] && <p className="text-red-600 text-xs mt-1">{errors[field]}</p>;

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateForgotPasswordForm({ email }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ email: true });
    
    const errs = validateForgotPasswordForm({ email });
    setErrors(errs);
    
    if (Object.keys(errs).length === 0) {
      console.log("✅ Valid form:", { email });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-200">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow">
        <h2 className="text-xl font-semibold text-center">Forgot Password</h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1"> Email <span className="text-red-500">*</span> </label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => handleBlur("email")} placeholder="example@email.com" />
            {renderError("email")}
          </div>

          <Button type="submit" className="w-full hover:cursor-pointer"> Send Reset Link </Button>
        </form>

        <p className="text-center text-sm">
          Already have an account.
          <Link href={LOGIN} className="text-blue-600 hover:underline"> Login </Link> here.
        </p>
      </div>
    </div>
  );
}
