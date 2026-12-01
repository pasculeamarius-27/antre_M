import { contractVersion, demoArtworkSchema, type DemoArtwork } from "@antre/contracts";

const demoArtwork = {
  id: "after-the-last-train",
  title: "After the Last Train",
  artistDisplayName: "Sera Vint (fictional)",
  description: "Ochre and charcoal bands cross a paper surface interrupted by an open circle.",
  medium: "Monotype on paper",
  contribution: "In this fictional artist contribution, the open circle marks the pause between two layers of ink.",
};

const simulatedInterpretation = {
  status: "simulated",
  text: "The alternating bands suggest the cadence of a repeated passage. The break in the circle could be read as a rest in that rhythm.",
} as const;

export const demoContribution = demoArtwork.contribution;

export function getDemoArtwork(): DemoArtwork {
  const { id, title, artistDisplayName, description, medium } = demoArtwork;
  return demoArtworkSchema.parse({
    contractVersion,
    artwork: { id, title, artistDisplayName, description, medium },
    interpretation: simulatedInterpretation,
  });
}
