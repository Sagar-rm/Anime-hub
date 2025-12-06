import { mockUserProfile } from "@/lib/user-context"

export async function GET() {
  return Response.json({ data: mockUserProfile })
}

export async function PUT(request: Request) {
  const body = await request.json()
  const updatedProfile = { ...mockUserProfile, ...body }
  return Response.json({ data: updatedProfile })
}
