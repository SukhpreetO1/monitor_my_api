import { ForgotPasswordForm, ForgotPasswordErrors } from "@/app/routes/page";

export function validateForgotPasswordForm(values: ForgotPasswordForm): ForgotPasswordErrors {
    const errors: ForgotPasswordErrors = {};
    const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;

    if (!values.email || !values.email.trim()) {
        errors.email = "Email is required.";
    } else if (!emailRegex.test(values.email)) {
        errors.email = "Invalid email format.";
    }

    return errors;
}
