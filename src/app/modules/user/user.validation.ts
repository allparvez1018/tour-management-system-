import z from "zod";
import { IsActive, Role } from "./user.interface";

export const createUserZodSchema = z.object({
    name: z.string({error: "Name mst be string"}).min(2,{message: "Name must be at least 2 characers long."}).max(50, {message: "Name cannot exced 50 characters."}),

    email: z.string({error: "Email must be string"}).email({message: "Invalid email address format."}).min(5, {message: "Email must be at least 5 characters long."}).max(100, {message: "Email cannot exceed 100 characters."}),

    password : z.string({error: "Password must be string"}).min(8, {message: "Password must be at least 8 characters."}).regex(/^(?=.*[A-Z])/, {message: "Password must contain at least 1 uppercase letter."}).regex(/^(?=.*[!@#$%^&*])/, {
        message: "Password must contain at least 1 special character.",
    }).regex(/^(?=.*\d)/, {message: "Password must be "}),

    phone: z.string({error: "Address must be string"}).max(200, {message: "Addres cannot exced 200 character"}).optional(),
    address: z
        .string({ error: "Address must be string" })
        .max(200, { message: "Address cannot exceed 200 characters." })
        .optional()
})

export const updateUserZodSchema = z.object({
    name: z.string({error : "Name must be string"}).min(2, {message: "Name must be at least 2 characters long."}).max(50, {message: "Name cannot exced 50 characters.."}).optional(),

     email: z.string({error: "Email must be string"}).email({message: "Invalid email address format."}).min(5, {message: "Email must be at least 5 characters long."}).max(100, {message: "Email cannot exceed 100 characters."}).optional(),

     password : z.string({error: "Password must be string"}).min(8, {message: "Password must be at least 8 characters."}).regex(/^(?=.*[A-Z])/, {message: "Password must contain at least 1 uppercase letter."}).regex(/^(?=.*[!@#$%^&*])/, {
        message: "Password must contain at least 1 special character.",
    }).regex(/^(?=.*\d)/, {message: "Password must be "}).optional(),

    phone: z.string({error: "Address must be string"}).max(200, {message: "Addres cannot exced 200 character"}).optional(),

    role: z.enum(Object.values(Role) as [string]).optional(),
    IsActive: z.enum(Object.values(IsActive) as [string]).optional(),
    isDeleted: z.boolean({error: "isDleted must be true of false"}).optional(),
    isVerified : z.boolean({error: "isVerified must be true or false"}).optional(),
    address : z.string({error: "Address must be string"}).max(200, {message: "Address cannot exceed 200 characters."}).optional()


})