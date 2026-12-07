// Old addresses Google still reports as 404 (Search Console, 8 Dec 2026). They are gone for good,
// so answer 410 and Google drops them faster. Runs only on these paths (see matcher).
import { NextResponse } from "next/server";

export function proxy() {
  return new NextResponse("Gone", { status: 410, headers: { "content-type": "text/plain", "x-robots-tag": "noindex" } });
}

export const config = {
  matcher: [
    "/auth",
    "/job-application-tracker",
    "/100xdevsregisterform",
    "/copilot",
    "/companyproblems",
    "/exec",
    "/cdn-cgi/l/email-protection",
  ],
};
