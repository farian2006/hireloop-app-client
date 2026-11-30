import { getJobs } from "@/lib/api/jobs"
import type { RawJob } from "@/lib/types/jobs"

import ManageJobsTable from "./manage-jobs-table"
import { getSession } from "@/lib/core/server"
import { redirect } from "next/navigation"

const ManageJobsPage = async () => {
  let jobs: RawJob[] = []
  let loadError: string | null = null

  try {
    const session = await getSession()

    if (!session?.user) {
      redirect("/sign-in")
    }
    jobs = await getJobs(`recruiterId=${session.user.id}`)
  } catch (error) {
    loadError =
      error instanceof Error ? error.message : "Failed to load job posts."
  }

  return <ManageJobsTable jobs={jobs} loadError={loadError} />
}

export default ManageJobsPage
