import { z } from "zod";

const ETHIOPIAN_PHONE_REGEX = /^(09|07)\d{8}$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(1, "Full name is required")
      .min(2, "Full name must be at least 2 characters")
      .max(50, "Full name must be at most 50 characters"),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    phone: z
      .string()
      .trim()
      .min(1, "Phone number is required")
      .regex(
        ETHIOPIAN_PHONE_REGEX,
        "Phone number must be a valid Ethiopian number (09XXXXXXXX or 07XXXXXXXX)",
      ),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(
        PASSWORD_REGEX,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number",
      ),
    passwordConfirm: z.string().min(1, "Password confirmation is required"),
    role: z.enum(["customer", "merchant", "moderator", "admin"], {
      error: "Please select a valid role",
    }),
    termsAccepted: z.boolean(),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "Passwords do not match",
    path: ["passwordConfirm"],
  })
  .refine((data) => data.termsAccepted === true, {
    message: "You must accept the terms and conditions",
    path: ["termsAccepted"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
