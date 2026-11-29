import { stripe } from "@/lib/stripe"
import { redirect } from "next/navigation"
import Link from "next/link"
import { CheckCircle2, ShieldCheck } from "lucide-react"
import { checkoutverify } from "@/lib/actions/payments"

export default async function CheckOutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>
}) {
  const { session_id } = await searchParams

  if (!session_id)
    throw new Error("Please provide a valid session_id (`cs_test_...`)")

  const { status, payment_status, customer_email, metadata, payment_intent } =
    await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["line_items", "payment_intent"],
    })

  const transactionId =
    typeof payment_intent === "object" && payment_intent !== null
      ? payment_intent.id
      : null

  if (status === "open") {
    return redirect("/")
  }

  if (status === "complete" && payment_status === "paid") {
    const result = await checkoutverify(session_id)
    console.log(result)
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4 text-zinc-200">
        <div className="w-full max-w-sm space-y-6">
          <div className="flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-900/30">
              <CheckCircle2 className="size-8 text-emerald-400" />
            </div>
          </div>

          <span className="flex items-center justify-center rounded-md border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium tracking-wider text-blue-400 uppercase">
            Upgrade Successful
          </span>

          <h2 className="text-center text-2xl font-bold tracking-tight text-white">
            Welcome to Hireloop Pro
          </h2>

          <p className="text-center text-sm text-zinc-400">
            Your payment of{" "}
            <span className="font-medium text-white">$20.00</span> was received
            perfectly.
          </p>

          <p className="flex flex-col text-center text-sm leading-relaxed text-zinc-400">
            All premium features are available on your account
            <span className="font-extrabold text-emerald-400">
              Now You Can Apply For Unlimited Jobs
            </span>
          </p>

          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
            <div className="mb-2 flex items-center gap-2">
              <span className="flex items-center gap-1.5 text-sm text-zinc-500">
                <ShieldCheck className="size-4" />
                Session ID Verified
              </span>
              <span className="ml-auto max-w-[120px] truncate font-mono text-xs text-zinc-400">
                {session_id}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 text-sm text-zinc-500">
                <ShieldCheck className="size-4" />
                Transaction ID
              </span>
              <span className="ml-auto max-w-[190px] font-mono text-xs text-zinc-400">
                {transactionId ?? "—"}
              </span>
            </div>
          </div>

          <Link
            href="/"
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-transparent bg-white px-4 py-3 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200"
          >
            Go to Workspace Dashboard <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    )
  }
}
