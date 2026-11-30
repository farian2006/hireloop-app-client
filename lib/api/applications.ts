import { ApplicationRow } from "../types/applications"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getApplications = async (query ="") : Promise<ApplicationRow[]>=> {
  const res = await fetch(`${BASE_URL}/applications?${query}`, {
    cache: "no-store",
  })
  if (!res.ok) {
    throw new Error(`Failed to load applications (HTTP ${res.status})`)
  }
  return res.json()
}
