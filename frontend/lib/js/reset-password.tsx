import { ResetPasswordForm, ResetPasswordErrors } from "@/app/routes/page";

export function validateResetPasswordForm(values: ResetPasswordForm): ResetPasswordErrors {
    const errors: ResetPasswordErrors = {};

    if (!values.newPassword || !values.newPassword.trim()) {
        errors.newPassword = "New password is required.";
    }

    if (!values.confirmPassword || !values.confirmPassword.trim()) {
        errors.confirmPassword = "Confirm password is required.";
    } else if (values.newPassword !== values.confirmPassword) {
        errors.confirmPassword = "Passwords do not match.";
    }

    return errors;
}