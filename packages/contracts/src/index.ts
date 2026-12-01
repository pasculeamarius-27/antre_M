import { z } from "zod";

export const contractVersion = "1";
const text = z.string().trim().min(1);

export const demoArtworkSchema = z.strictObject({
  contractVersion: z.literal(contractVersion),
  artwork: z.strictObject({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: text,
    artistDisplayName: text,
    description: text,
    medium: text,
  }),
  interpretation: z.strictObject({
    status: z.literal("simulated"),
    text,
  }),
});

export const apiErrorSchema = z.strictObject({
  contractVersion: z.literal(contractVersion),
  error: z.strictObject({
    code: z.literal("DEMO_ARTWORK_UNAVAILABLE"),
    message: text,
  }),
});

export type DemoArtwork = z.infer<typeof demoArtworkSchema>;
