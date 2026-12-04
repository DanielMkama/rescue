import { z } from "zod";

export const contactCreatorSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email address"),
  message: z.string().min(10, "Say a little more about how you can help"),
});

export type ContactCreatorInput = z.infer<typeof contactCreatorSchema>;
