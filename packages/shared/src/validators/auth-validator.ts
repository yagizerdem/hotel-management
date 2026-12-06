import * as z from "zod";

export function createRegisterSchema() {
  return z.object({
    email: z.string().email(),
    userName: z.string().min(3),
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    password: z.string().min(6),
  });
}

export type RegisterInput = z.infer<ReturnType<typeof createRegisterSchema>>;

export function createLoginSchema() {
  return z.object({
    email: z.string().email(),
    password: z.string().min(8),
  });
}

export type LoginInput = z.infer<ReturnType<typeof createLoginSchema>>;
