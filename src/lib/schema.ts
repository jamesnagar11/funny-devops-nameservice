import * as z from 'zod';

export const Player = z.object({
    name: z.string().min(3, "Name should contain atleast 3 characters"),
    distance: z.number().min(1).max(1000),
    object: z.string(),
    x: z.number(),
    y: z.number()
})