import { apiErrorSchema, contractVersion } from "@antre/contracts";
import { getDemoArtwork } from "../../../../server/demo-artwork";

const headers = { "Cache-Control": "no-store" };

export function GET(): Response {
  try {
    return Response.json(getDemoArtwork(), { headers });
  } catch {
    const body = apiErrorSchema.parse({
      contractVersion,
      error: {
        code: "DEMO_ARTWORK_UNAVAILABLE",
        message: "The demo artwork is temporarily unavailable.",
      },
    });
    return Response.json(body, { status: 500, headers });
  }
}
