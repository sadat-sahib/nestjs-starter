import z from "zod";


export const createPropertyZodDto = z.object({
    name: z.string().min(3).max(50),
    description: z.string().min(5).max(50),
    area: z.number().int().positive()
})
.required();

export type CreatePropertyZodDto = z.infer<typeof createPropertyZodDto>;