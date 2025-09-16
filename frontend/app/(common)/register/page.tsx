'use client';
import { Button, Input, Link, LOGIN, validateRegisterForm, RegisterErrors, Eye, EyeOff } from "@/app/routes/page";
import React, { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [touched, setTouched] = useState({
    name: false,
    username: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const renderError = (field: keyof RegisterErrors) =>
    touched[field] && errors[field] && <p className="text-red-600 text-xs mt-1">{errors[field]}</p>;

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateRegisterForm({ name, username, email, password, confirmPassword }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, username: true, email: true, password: true, confirmPassword: true });
    
    const errs = validateRegisterForm({ name, username, email, password, confirmPassword });
    setErrors(errs);
    
    if (Object.keys(errs).length === 0) {
      console.log("✅ Valid form:", { name, username, email, password });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-200">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow">
        <h2 className="text-xl font-semibold text-center">Sign Up</h2>

        <form className="space-y-4" onSubmit={handleSubmit} autoComplete="off">
          <div>
            <label className="block text-sm font-medium mb-1"> Name <span className="text-red-500">*</span> </label>
            <Input value={name} onChange={(e) => setName(e.target.value)} onBlur={() => handleBlur("name")} placeholder="John Doe" />
            {renderError("name")}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1"> Username <span className="text-red-500">*</span> </label>
            <Input value={username} onChange={(e) => setUsername(e.target.value)} onBlur={() => handleBlur("username")} placeholder="John01"/>
            {renderError("username")}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1"> Email <span className="text-red-500">*</span> </label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => handleBlur("email")} placeholder="example@email.com"/>
            {renderError("email")}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1"> Password <span className="text-red-500">*</span> </label>
            <div className="relative">
              <Input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} onBlur={() => handleBlur("password")} placeholder="********"
                className={`pr-10 ${touched.password ? errors.password ? "border-red-500" : confirmPassword && password === confirmPassword ? "border-green-500" : "" : ""
                  }`}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {renderError("password")}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1"> Confirm Password <span className="text-red-500">*</span> </label>
            <div className="relative">
              <Input type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} onBlur={() => handleBlur("confirmPassword")} placeholder="********"
                className={`pr-10 ${touched.confirmPassword ? errors.confirmPassword ? "border-red-500" : password && confirmPassword && password === confirmPassword ? "border-green-500" : "" : ""
                  }`}
              />
              <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {renderError("confirmPassword")}
          </div>

          <Button type="submit" className="w-full hover:cursor-pointer"> Register </Button>
        </form>

        <p className="text-center text-sm">
          Already have an account?{" "} <Link href={LOGIN} className="text-blue-600 hover:underline"> Login </Link>
        </p>
      </div>
    </div>
  );
}
