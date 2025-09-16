import { LoginForm, LoginErrors } from "@/app/routes/page";

export function validateLoginForm(values: LoginForm): LoginErrors {
    const errors: LoginErrors = {};

    const usernameRegex = /^[a-zA-Z0-9_]{3,16}$/;
    const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*]{8,}$/;

    if (!values.identifier.trim()) {
        errors.identifier = "Username or Email is required.";
    } else if (!usernameRegex.test(values.identifier) && !emailRegex.test(values.identifier)) {
        errors.identifier = "Must be a valid username or email.";
    }

    if (!values.password.trim()) {
        errors.password = "Password is required.";
    } else if (!passwordRegex.test(values.password)) {
        errors.password = "Password must be at least 8 characters, include a letter and a number.";
    }

    return errors;
}
