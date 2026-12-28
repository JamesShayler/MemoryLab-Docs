// Refuses to deploy if attaching the custom domain could overwrite something.
//
// Outside a terminal, `wrangler deploy` sets override_existing_dns_record and
// override_existing_origin without asking. This check allows the deploy only if
// the hostname is already attached to this Worker, or has no A, AAAA or CNAME
// answer at all. It fails closed on any error.

const HOSTNAME = "docs.sharlab.cc";
const WORKER = "memorylab-docs";

const { CLOUDFLARE_API_TOKEN: token, CLOUDFLARE_ACCOUNT_ID: account } = process.env;

class Refusal extends Error {}

function stop(message) {
  throw new Refusal(message);
}

async function getJson(url, headers) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(20_000) });
  if (!response.ok) stop(`${new URL(url).host} returned HTTP ${response.status}; not deploying.`);
  return response.json();
}

async function main() {
  if (!token || !account) stop("Cloudflare credentials are missing.");

  const domains = await getJson(
    `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account)}/workers/domains?hostname=${HOSTNAME}`,
    { Authorization: `Bearer ${token}` },
  );
  if (!domains.success || !Array.isArray(domains.result)) stop("Could not list Workers custom domains; not deploying.");

  const attached = domains.result.find((domain) => domain.hostname === HOSTNAME);
  if (attached) {
    if (attached.service !== WORKER) {
      stop(`${HOSTNAME} is attached to another Worker. Detach it in the Cloudflare dashboard first.`);
    }
    console.log(`${HOSTNAME} is already attached to ${WORKER}.`);
    return;
  }

  for (const type of ["A", "AAAA", "CNAME"]) {
    const dns = await getJson(`https://cloudflare-dns.com/dns-query?name=${HOSTNAME}&type=${type}`, {
      Accept: "application/dns-json",
    });
    // 0 = NOERROR, 3 = NXDOMAIN.
    if (dns.Status !== 0 && dns.Status !== 3) stop(`DNS lookup failed with status ${dns.Status}; not deploying.`);
    if (dns.Answer?.length) {
      stop(
        `${HOSTNAME} already has a DNS record (${type} lookup answered) that is not this Worker's custom domain. ` +
          "Deploying would overwrite it. Check the zone, remove the record if it is safe to, then re-run.",
      );
    }
  }
  console.log(`${HOSTNAME} has no existing DNS record; safe to attach.`);
}

main().catch((error) => {
  const message = error instanceof Refusal ? error.message : `Domain check failed: ${error.message}`;
  console.log(`::error::${message}`);
  process.exitCode = 1;
});
