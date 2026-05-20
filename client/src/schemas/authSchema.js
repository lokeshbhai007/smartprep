export const loginSchema = {
  email: { required: "Email is required", pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" } },
  password: { required: "Password is required", minLength: { value: 8, message: "Min 8 characters" } },
};

export const registerSchema = {
  fullName: { required: "Full name is required" },
  email: { required: "Email is required", pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" } },
  password: { required: "Password is required", minLength: { value: 8, message: "Min 8 characters" } },
};