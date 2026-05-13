import * as yup from "yup";

export const registrationSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Name is required"),

  email: yup
    .string()
    .email("Invalid Email")
    .required("Email is required")
    .test("check-email", "Email already exists", async (value) => {
      if (!value) return true;

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users?email=${value}`
        );
        const data = await response.json();
        return data.length === 0;
      } catch {
        return true;
      }
    }),

  password: yup
    .string()
    .required("Password is required")
    .min(8, "At least 8 characters required")
    .matches(/[a-z]/, "At least one lowercase letter")
    .matches(/[A-Z]/, "At least one uppercase letter")
    .matches(/[0-9]/, "At least one number")
    .matches(/[@$!%*?&]/, "At least one special character"),

  password2: yup
    .string()
    .required("Confirm password is required")
    .oneOf([yup.ref("password")], "Password must match"),
});