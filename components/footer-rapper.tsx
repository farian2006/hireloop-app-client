"use client"

import { usePathname } from "next/navigation"
import { Footer } from "@/components/footer"

const HIDDEN_ON = ["/dashboard", "/payment", "/checkout", "/success","/browse-jobs"]

export const FooterWrapper = () => {
  const pathname = usePathname()

  if (HIDDEN_ON.some((path) => pathname.startsWith(path))) return null

  return <Footer />
}
