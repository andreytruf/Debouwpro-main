# DE BOUW PRO — Main

Production candidate for the Dutch V2 static website, sourced from Test commit `07d901a` ([Test PR #1](https://github.com/andreytruf/Debouwpro-test/pull/1)). The release includes the homepage, Energy and the supporting service and legal routes linked from the site.

## Build and check

Use Node.js 22 or newer. Run `npm ci`, `npm run check`, `npx playwright install chromium`, then `npm test`. GitHub Actions checks builds, internal links and assets, responsive layouts, accessibility, routing and browser privacy behavior.

## Promote Test → Main

1. Pin the Test SHA, review the diff and require successful checks. Verify the selected Test build at its separate workers.dev URL, including the robots header, assets, links and the browser privacy audit.
2. Open a Main PR from the verified Test revision. Keep the Main Worker configuration and review any environment-specific changes. Record the Test SHA, GitHub Actions results and remaining launch issues in the PR.
3. Obtain explicit owner approval of the exact Main commit before releasing it. The manual workflow requires the repository owner to dispatch the full approved SHA and checks it against the selected main branch revision. Use the protected GitHub `production` environment with an owner reviewer, a scoped Workers credential and the verified Cloudflare account ID. Provide those credentials only through environment settings.
4. Keep the Main Worker private during preparation. Both workers.dev and version URLs are disabled in Wrangler. The Cloudflare Worker has been provisioned without an active deployment, custom domains or routes. Approval and domain setup are separate launch decisions.

## Domain cutover and rollback

1. Confirm the exact Main SHA and review linked service pages and concept legal pages as part of that release. Verify the GitHub `production` environment, the account variable and the scoped Workers credential. Deploy the approved revision privately first.
2. Export the full STRATO zone and capture the forwarding settings before any changes. The apex currently forwards to `https://www.debouwnl.com/` with HTTP 301. The Cloudflare zone is pending and STRATO remains authoritative. Reconcile the full zone, including Google MX, SPF, DKIM, DMARC and verification records. The Google verification CNAME seen in STRATO is absent from the current Cloudflare import.
3. With separate approval for DNS changes, plan the parent DS transition before changing nameservers. The public DS lookup on 27 November 2026 returned no DS. Recheck the parent immediately before changing delegation. If an old DS is present, coordinate its removal and verify resolution with validating resolvers before switching nameservers. Activate the Cloudflare zone and verify DNS parity and mail flow. If re-enabling DNSSEC, publish the Cloudflare DS only after validating the new signing setup.
4. With domain attachment approved, resolve any existing DNS record conflicts on the web hostnames, attach the apex to Main, and configure `www` to redirect to the apex while preserving paths and query strings. Check TLS, redirects, service and Energy routes, the contact flow and browser privacy on the live domain.
5. Keep a web rollback ready. Restore the recorded Worker version if one exists, or remove the new web attachment and restore forwarding to the old destination. If reverting DNS delegation, restore the recorded STRATO zone and coordinate the DS changes with the active nameservers. Verify web and Google mail after rollback.

## SEO and privacy at launch

Main indexes the reviewed homepage, service pages, and Energy pages after production deploy. `scripts/build-seo.mjs` lists those canonical URLs in `sitemap.xml`, and `robots.txt` allows crawling and advertises the sitemap. Legal/support pages and 404s retain `noindex`; unpublished documents are not deployed. Test and Playground are separate builds and are unchanged.

After an approved deploy, verify HTTPS, www redirection, public robots metadata and response headers, robots.txt and sitemap.xml. Use Google Search Console for live URL inspection and sitemap submission. A crawler must fetch each page to decide whether it will appear in results.

## Rollback

Before promotion, record the current Worker version ID from Cloudflare Deployments, the matching Git SHA, the target Worker and public URL settings. To restore a previous version, use Cloudflare Deployments for that Worker or authenticate with the project's Wrangler and run `npx wrangler rollback <known-good-version-id>` in the corresponding repository. Production rollback requires owner approval. Then check the active version, response status, robots settings, key pages and asset links. Worker rollback restores code and static assets. Domain, route and other account settings need separate reconciliation. If a first deployment has no previous version, keep its public endpoints disabled and deploy a corrected, approved revision.

Public contacts are **hallo@debouwpro.nl**, **info@debouwpro.nl** and **+31 6 12350850**.
