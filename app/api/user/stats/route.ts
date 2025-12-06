import { mockUserStats } from "@/lib/user-context"

export async function GET() {
  return Response.json({ data: mockUserStats })
}
