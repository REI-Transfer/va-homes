import type { Metadata } from "next"
import Link from "next/link"
import { FooterLinks } from "@/components/polar/footer-links"
import { getConfig } from "@/lib/config"
import { LEGAL_VERSION_LABEL } from "@/lib/consent"
import { TermsBody } from "@/components/legal-pages"

const config = getConfig()

export const metadata: Metadata = {
  title: `${config.companyName} | Terms & Conditions`,
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white" style={{ ["--brand-accent" as string]: "var(--accent-brand)" }}>
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link href="/"><img src={config.logoUrl} alt={config.companyName} className="h-16 w-auto" /></Link>
          <Link href="/" className="text-sm font-medium transition-colors" style={{ color: "var(--accent-brand)" }}>&larr; Back to Home</Link>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold text-[#0F1D2F] mb-2">{config.companyName} Terms &amp; Conditions</h1>
        <p className="text-sm text-[#5A6B7D] mb-10">Last updated: {LEGAL_VERSION_LABEL}</p>
        <TermsBody companyName={config.companyName} phoneDisplay={config.phoneDisplay} phoneHref={config.phoneHref} />
      </div>
      <FooterLinks />
    </main>
  )
}
