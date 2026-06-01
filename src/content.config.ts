import { glob } from "astro/loaders";
import {defineCollection} from "astro:content";
import {z} from "zod";

const books = defineCollection({
    loader: glob({base: "src/content/books", pattern: "*.md"}),
    schema: z.object({
        title: z.string(),
        author: z.string(),
        rating: z.number(),
        summary: z.string(),
        slug: z.string(),
    })
})

export const collections = {
    books
};