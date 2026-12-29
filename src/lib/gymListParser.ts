import { GetGymsResponse } from "@/lib/types";
import { gyms } from "@/lib/testResponses/gyms";

export const gymListParser = (): GetGymsResponse =>
  gyms
    .map(({ name, globalGymId }) => ({
      name,
      id: String(globalGymId.identifier),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
