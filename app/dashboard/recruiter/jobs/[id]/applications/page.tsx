import { getSession } from "@/lib/core/server"
import { redirect } from "next/navigation"
import Link from "next/link"

import { getApplications } from "@/lib/api/applications"

interface JobApplicationsPageProps {
  params: { id: string }
}

const JobApplicationsPage = async ({ params }: JobApplicationsPageProps) => {
  const { id: jobId } = await params

  const session = await getSession()
  if (!session?.user) {
    redirect("/sign-in")
  }

  if (session.user.role !== "recruiter") {
    redirect("/sign-in")
  }

  let applications: any[] = []
  let loadError: string | null = null

  try {
    applications = await getApplications(`jobId=${jobId}`)
  } catch (error) {
    loadError =
      error instanceof Error ? error.message : "Failed to load applications."
  }

  return (
    <div className="min-h-screen w-full bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              Job Applications
            </h1>
            <p className="text-sm text-muted-foreground">
              Review and manage applications for this job post.
            </p>
          </div>
          <Link
            href="/dashboard/recruiter/jobs"
            className="inline-flex items-center gap-2 rounded-lg border border-input bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80"
          >
            ← Back to Jobs
          </Link>
        </div>

        {loadError && (
          <div
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
          >
            Failed to load applications: {loadError}
          </div>
        )}

        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Applicant
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Email
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Applied At
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Status
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {applications.length === 0 && !loadError && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-sm text-muted-foreground"
                  >
                    No applications yet.
                  </td>
                </tr>
              )}
              {applications.map((app) => (
                <tr key={app._id || app.id} className="border-b border-border">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted"
                      >
                        <span className="text-xs font-medium">
                          {app.applicantName?.charAt(0) || "?"}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {app.applicantName || "Unknown"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {app.applicantEmail || "—"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {app.applicantEmail || "—"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {app.appliedAt
                      ? new Date(app.appliedAt).toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold border-transparent bg-amber-100 text-amber-800"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      {app.status || "Pending"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <select
                        defaultValue={app.status || "pending"}
                        className="rounded-md border border-input bg-background px-2 py-1 text-sm outline-none focus:ring-1 focus:ring-ring disabled:opacity-50 disabled:pointer-events-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="accepted">Accepted</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default JobApplicationsPage