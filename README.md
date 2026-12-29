# MemoryLab documentation

Source for the MemoryLab documentation site, built with [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build) and served from Cloudflare Workers Static Assets at
`https://docs.sharlab.cc`. The application's source repository
(`JamesShayler/MemoryLab`) is private.

The application's preview downloads are published as
[releases of this repository](https://github.com/JamesShayler/MemoryLab-Docs/releases).
They are not signed.

## Local development

Requires Node.js 22.12 or later.

```sh
npm ci
npm run dev      # local preview
npm run build    # writes dist/ and validates internal links
```

## How publishing works

`.github/workflows/docs.yml`:

| Event | Result |
| --- | --- |
| Pull request from a fork | Build only. No secrets are exposed. |
| Pull request from this repository | Build, then upload a preview version (not deployed) with the alias `pr-<number>`. |
| Push to `main`, or manual run on `main` | Build, check the domain, deploy, verify the live site. |

Without the Cloudflare secrets, preview and deployment are skipped with a notice. A green run
in that state means only that the site built. Dependabot pull requests do not receive Actions
secrets, so they get no preview.

Previews are served from `pr-<number>-memorylab-docs.<your-subdomain>.workers.dev`, not from
`docs.sharlab.cc`, and are public to anyone who has the address. The address is printed in the
log of the upload step.

## One-time setup

1. **Cloudflare zone.** `sharlab.cc` must be an active zone in the Cloudflare account that will
   host the site.
2. **DNS.** In that zone, check that `docs.sharlab.cc` has no existing record. Also check for a
   wildcard (`*.sharlab.cc`) record, which makes the hostname resolve and stops the first
   deployment.
3. **workers.dev subdomain.** Register one under *Workers & Pages* if the account has none.
   Preview addresses need it.
4. **API token.** Create a custom token limited to this account and zone:
   - Account, *Workers Scripts*: Edit
   - Zone `sharlab.cc`, *Workers Routes*: Edit

   This is the intended minimum and has not yet been tried against a live account. If Wrangler
   reports an authentication error (code 10000), use Cloudflare's **Edit Cloudflare Workers**
   token template, restricted to this account and zone.
5. **GitHub secrets.** In the repository under *Settings > Secrets and variables > Actions*, add
   `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Never commit either value.
6. **First deployment.** Run the *Docs* workflow on `main`. It creates the `memorylab-docs`
   Worker and attaches the custom domain. Certificate issue can take a few minutes; if
   verification times out, re-run the job.
7. **Repository settings.** Enable private vulnerability reporting (the security policy depends
   on it), and protect `main` so that changes need a passing `build` check.

## Domain safeguard

When Wrangler runs without a terminal, as it does in CI, `wrangler deploy` replaces conflicting
DNS records and moves a custom domain from another Worker **without asking**. Before every
deployment, `.github/scripts/guard-domain.mjs` therefore stops the run unless the hostname is
already attached to `memorylab-docs` or has no A, AAAA or CNAME answer. Apply the same care to
a manual `npx wrangler deploy`: run it in an interactive terminal so that Wrangler asks first.

## Licence

[Apache License 2.0](LICENSE). Copyright SHARLAB.
