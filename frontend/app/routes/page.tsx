export { default as Link } from "next/link";
export { default as Image } from "next/image";
export { useRouter } from "next/navigation";

// Components
export { Navbar } from "../(common)/navbar/page";
export { Footer } from "../(common)/footer/page";
export { CONTENT } from "../constants/content";

export { Input } from "@/components/ui/input";
export { Button } from "@/components/ui/button";
export { Menu, X, Eye, EyeOff } from "lucide-react";


// Images path
export const MONITORING_SCREEN = "/assets/landing/monitor_screen.png";
export const ANALYTICS = "/assets/landing/analytics.png";
export const CLOUD = "/assets/landing/cloud.png";
export const BELL = "/assets/landing/bell.png";
export const TEAM = "/assets/landing/team.png";

// JS and interface files
export type { RegisterForm, RegisterErrors, LoginForm, LoginErrors, ForgotPasswordForm, ForgotPasswordErrors, ResetPasswordForm, ResetPasswordErrors } from "@/lib/interfaces";
export { validateLoginForm } from "@/lib/js/login";
export { validateRegisterForm } from "@/lib/js/register";
export { validateForgotPasswordForm } from "@/lib/js/forgot-password";
export { validateResetPasswordForm } from "@/lib/js/reset-password";

// Backend routes
export const REGISTER_API = `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/register`;
export const LOGIN_API = `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login`;
export const FORGOT_PASSWORD_API = `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/forgot-password`;
export const RESET_PASSWORD_API = `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/reset-password`;

// Page redirection routes
export const HOME = "/";
export const LOGIN = "../login";
export const FORGOT_PASSWORD = "../forgot-password";
export const REGISTER = "../register";
export const DASHBOARD = "../dashboard";
export const PROFILE = "../profile";