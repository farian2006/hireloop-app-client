const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getApplications = async (jobId: string) => {
  const res = await fetch(`${BASE_URL}/applications?jobId=${jobId}`, {
    cache: "no-store",
  })
  if (!res.ok) {
    throw new Error(`Failed to load applications (HTTP ${res.status})`)
  }
  return res.json()
}
