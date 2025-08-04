export function validateLogin(form: {
  email: string;
  password: string;
  confirmPassword: string;
}) {
  const errors: Record<string, string> = {};

  if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = "Invalid email format";
  }
  if (!/^(?=.*\d).{6,}$/.test(form.password)) {
    errors.password =
      "Password must be at least 6 characters and contain a number";
  }
  if (form.password !== form.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  return { errors, isValid: Object.keys(errors).length === 0 };
}
