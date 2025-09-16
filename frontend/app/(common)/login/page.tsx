'use client';
import { Button, FORGOT_PASSWORD, Input, Link, REGISTER, validateLoginForm, LoginErrors, Eye, EyeOff } from "@/app/routes/page";
import React, { useState } from "react";

export default function LoginPage() {
    const [identifier, setIdentifier] = useState(""); // username OR email
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<LoginErrors>({});
    const [showPassword, setShowPassword] = useState(false);
    const [touched, setTouched] = useState({
        identifier: false,
        password: false,
    });

    const renderError = (field: keyof LoginErrors) =>
        touched[field] && errors[field] && <p className="text-red-600 text-xs mt-1">{errors[field]}</p>;

    const handleBlur = (field: keyof typeof touched) => {
        setTouched((prev) => ({ ...prev, [field]: true }));
        setErrors(validateLoginForm({ identifier, password }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setTouched({ identifier: true, password: true });

        const errs = validateLoginForm({ identifier, password });
        setErrors(errs);
    
        if (Object.keys(errs).length === 0) {
            console.log("✅ Login with:", { identifier, password });
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-200">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow">
                <h2 className="text-xl font-semibold text-center">Login</h2>

                <form className="space-y-4" onSubmit={handleSubmit} autoComplete="off">
                    <div>
                        <label className="block text-sm font-medium mb-1"> Username or Email <span className="text-red-500">*</span> </label>
                        <Input type="text" value={identifier} onChange={(e) => setIdentifier(e.target.value)} onBlur={() => handleBlur("identifier")} placeholder="username or example@email.com" />
                        {renderError("identifier")}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1"> Password <span className="text-red-500">*</span> </label>
                        <div className="relative">
                            <Input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} onBlur={() => handleBlur("password")} placeholder="********"
                                className={`pr-10 ${touched.password ? errors.password ? "border-red-500" : "" : ""}`}
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700" >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {renderError("password")}
                    </div>

                    <div className="flex justify-between items-center text-sm float-right">
                        <Link href={FORGOT_PASSWORD} className="text-blue-600 hover:underline" >
                            Forgot password?
                        </Link>
                    </div>

                    <Button type="submit" className="w-full hover:cursor-pointer"> Log in </Button>
                </form>

                <p className="text-center text-sm">
                    Don’t have an account?{" "} Create new account
                    <Link href={REGISTER} className="text-blue-600 hover:underline"> here </Link>
                </p>
            </div>
        </div>
    );
}