// Register Form Interface
export interface RegisterForm {
    name: string;
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export interface RegisterErrors {
    name?: string;
    username?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
}

// Login Form Interface
export interface LoginForm {
    identifier: string;
    password: string;
}

export interface LoginErrors {
    identifier?: string;
    password?: string;
}

// Forgot Password Form Interface
export interface ForgotPasswordForm {
    email: string;
}

export interface ForgotPasswordErrors {
    email?: string;
}

// Reset Password Form Interface
export interface ResetPasswordForm {
    newPassword: string;
    confirmPassword: string;
}

export interface ResetPasswordErrors {
    newPassword?: string;
    confirmPassword?: string;
}