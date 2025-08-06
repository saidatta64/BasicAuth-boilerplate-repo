import z from "zod";
import { TaskPrority,TaskTags } from "./types";

export const signInSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(4, "Password must be at least 4 characters").nonoptional()
});

export const SignUpSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters").max(20, "Username must be less than 20 characters"),
    password: z.string().min(4, "Password must be at least 4 characters").max(100, "Password must be less than 100 characters")
})

export const task = z.object({
    userId : z.int(),
    name : z.string(),
    description : z.string(),
    startedby : z.date(),
    endDate : z.date(),
    taskpriority : TaskPrority,
    tasktags : TaskTags
})

export type SignUpInput = z.infer<typeof SignUpSchema>
export type SingInInput = z.infer<typeof signInSchema>