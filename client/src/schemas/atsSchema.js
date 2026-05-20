export const atsSchema = {
  jd: { required: "Job description is required", minLength: { value: 50, message: "JD too short" } },
  targetRole: { required: "Target role is required" },
  salaryBand: { required: "Salary band is required" },
};