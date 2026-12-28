// Confirms the live site is serving the build that was just deployed.
// Retries because a first deploy waits for DNS and certificate issuance.

const SITE = "https://docs.sharlab.cc";
const ATTEMPTS = 30;
const DELAY_MS = 20_000;

const expected = process.env.BUILD_ID;

async function get(path) {
  const response = await fetch(`${SITE}${path}`, {
    headers: { "Cache-Control": "no-cache" },
    signal: AbortSignal.timeout(20_000),
  });
  return { status: response.status, body: await response.text() };
}

async function check() {
  const id = await get(`/build-id.txt?t=${Date.now()}`);
  if (id.status !== 200 || id.body.trim() !== expected) return `build-id.txt: HTTP ${id.status}, not this build yet`;

  const home = await get("/");
  if (home.status !== 200 || !home.body.includes("MemoryLab")) return `home page: HTTP ${home.status} or missing "MemoryLab"`;

  const missing = await get(`/no-such-page-${Date.now()}`);
  if (missing.status !== 404) return `missing page returned HTTP ${missing.status}, expected 404`;

  return null;
}

async function verify() {
  if (!expected) return false;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    let problem;
    try {
      problem = await check();
    } catch (error) {
      problem = error.cause?.code ?? error.message;
    }
    if (!problem) return true;
    console.log(`Attempt ${attempt}/${ATTEMPTS}: ${problem}`);
    if (attempt < ATTEMPTS) await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
  }
  return false;
}

if (await verify()) {
  console.log(`::notice::${SITE} is serving build ${expected}.`);
} else {
  console.log(`::error::${SITE} did not serve the deployed build.`);
  process.exitCode = 1;
}
