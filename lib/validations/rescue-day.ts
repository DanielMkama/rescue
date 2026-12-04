import { z } from "zod";

export const rescueDayRegistrationSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email address"),
  role: z.enum(["project", "help", "both"], {
    message: "Choose how you'll take part",
  }),
  details: z
    .string()
    .max(500, "Keep it under 500 characters")
    .optional()
    .or(z.literal("")),
});

export type RescueDayRegistrationInput = z.infer<
  typeof rescueDayRegistrationSchema
>;
