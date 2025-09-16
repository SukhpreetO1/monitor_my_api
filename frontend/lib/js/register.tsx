import { RegisterForm, RegisterErrors } from "@/app/routes/page";

export function validateRegisterForm(values: RegisterForm): RegisterErrors {
  const errors: RegisterErrors = {};

  const usernameRegex = /^[a-zA-Z0-9_]{3,16}$/;
  const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*]{8,}$/;

  if (!values.name.trim()) errors.name = "Name is required.";

  if (!values.username.trim()) {
    errors.username = "Username is required.";
  } else if (!usernameRegex.test(values.username)) {
    errors.username = "Username must be 3-16 characters, letters, numbers, or underscores.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!emailRegex.test(values.email)) {
    errors.email = "Invalid email format.";
  }

  if (!values.password.trim()) {
    errors.password = "Password is required.";
  } else if (!passwordRegex.test(values.password)) {
    errors.password = "Password must be at least 8 characters, include a letter and a number.";
  }

  if (!values.confirmPassword.trim()) {
    errors.confirmPassword = "Confirm Password is required.";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}
