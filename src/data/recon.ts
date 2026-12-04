export type ReconStage = "Frame" | "Discover" | "Validate" | "Synthesise";

export type ReconTool = {
  name: string;
  role: string;
  href?: string;
  command?: string;
  caveat?: string;
};

export type ReconSignal = {
  label: string;
  body: string;
};

export type ReconCode = {
  title: string;
  body: string;
  note?: string;
};

export type ReconNote = {
  tone: "info" | "warning" | "success";
  title: string;
  body: string;
};

export type ReconPhase = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  stage: ReconStage;
  summary: string;
  objectives: string[];
  signals?: ReconSignal[];
  tools: ReconTool[];
  code?: ReconCode[];
  note?: ReconNote;
  output: string;
  gate: string;
};

export const reconPrinciples = [
  {
    index: "01",
    title: "Permission before packets",
    body: "Scope is a boundary, not a suggestion. Every active request must belong to an authorised target and technique.",
  },
  {
    index: "02",
    title: "Passive before active",
    body: "Start with data other people already collected. It is broader, safer, and reveals relationships before you touch a host.",
  },
  {
    index: "03",
    title: "Evidence over output",
    body: "A list of names is not a map. Keep the source, timestamp, scope decision, and reason for every asset that survives triage.",
  },
  {
    index: "04",
    title: "The loop never really ends",
    body: "New certificates, JavaScript, URLs, and services send you back to scope and validation. Recon is a continuous model, not a one-time scan.",
  },
];

export const scopeStates = [
  {
    label: "In scope",
    body: "The policy names the hostname, wildcard, IP, or application explicitly. Keep the exact wording.",
  },
  {
    label: "Out of scope",
    body: "The policy excludes it, or it belongs to a third party whose systems are not part of the engagement.",
  },
  {
    label: "Third party",
    body: "A SaaS status page, CDN, support platform, or shared service. Discovery is not ownership.",
  },
  {
    label: "Unknown",
    body: "Ownership or permission is unclear. Record it, do not test it, and ask the program if it matters.",
  },
];

export const handoffChecklist = [
  "Scope summary with the policy date, explicit inclusions, exclusions, and open questions.",
  "Asset inventory with stable IDs, hostnames, IPs, ports, technologies, scope, source, and last-seen dates.",
  "Endpoint and parameter inventory with methods, authentication requirements, and provenance.",
  "Live-host evidence: status, redirect target, title, technologies, and certificate clues.",
  "JavaScript inventory with file URLs, hashes, extracted endpoints, and a redacted secret-review note.",
  "Prioritised interesting list where every item has a hypothesis and a safe first test.",
  "Open questions for the program: ownership, test accounts, rate limits, and ambiguous scope.",
  "A short next-action plan that another authorised tester can pick up without repeating collection.",
];

export const phases: ReconPhase[] = [
  {
    id: "phase-01",
    index: "01",
    title: "Scope Analysis",
    kicker: "Define the boundary before collecting a single asset.",
    stage: "Frame",
    summary:
      "Reconnaissance starts with permission, not tooling. I turn the program policy into a written boundary, identify the brands and products that belong to the target, and record what is explicitly excluded. This prevents the most expensive mistake in bug bounty: testing something that was never authorised.",
    objectives: [
      "Read the program policy and record the exact date and version that was checked.",
      "Separate exact hostnames, wildcard entries, IP ranges, applications, and excluded assets.",
      "Identify related brands, products, acquired companies, mobile apps, APIs, and support portals.",
      "Record prohibited techniques, rate limits, test-account rules, and the disclosure channel.",
      "Build an initial asset inventory with a four-state scope label: in, out, third party, or unknown.",
    ],
    signals: scopeStates,
    tools: [
      {
        name: "Program policy",
        role: "The authoritative source for what is authorised. The scope page, program brief, and any linked rules are the first documents I read.",
        caveat: "A scope page can change. Re-check it at the start of every session.",
      },
      {
        name: "Scope register",
        role: "A plain-text or spreadsheet record that translates the policy into testable decisions. It is the reference for every later phase.",
        caveat: "A regex or wildcard match is not a scope decision. Review the exact wording.",
      },
      {
        name: "Asset inventory",
        role: "An initial list of domains, applications, products, and brands. It grows as discovery produces new leads.",
        caveat: "Start with known assets, not assumptions about what the organisation owns.",
      },
    ],
    code: [
      {
        title: "scope.md — a small record with large consequences",
        body: `# Scope — example.com

- Program: Example Bug Bounty Program
- Policy checked: 2026-12-04
- In scope: example.com, *.example.com
- Out of scope: billing.example.com, all third-party services
- Prohibited: DoS, social engineering, brute force
- Rate limit: conservative; no more than 20 requests/second
- Test accounts: available on request
- Open question: ownership of cdn.example.com`,
        note: "The exact policy wins over this template. Keep the source URL and the date beside it.",
      },
    ],
    note: {
      tone: "warning",
      title: "Discovery never creates permission",
      body: "Finding a hostname, certificate, open port, or URL does not make it in scope. If ownership or authorisation is unclear, mark it unknown and do not send traffic to it.",
    },
    output: "A written scope record, an initial asset inventory, and a short list of open questions.",
    gate: "Every known asset has a scope state. No active technique is used until its target and method are both allowed.",
  },
  {
    id: "phase-02",
    index: "02",
    title: "Passive Reconnaissance",
    kicker: "Read what the internet already knows before touching the target.",
    stage: "Discover",
    summary:
      "Passive reconnaissance collects information from third-party indexes, archives, certificates, and public code. It does not send traffic to the target, so it is the safest way to build a broad candidate list and understand ownership before active validation begins.",
    objectives: [
      "Check Certificate Transparency for hostnames and certificates tied to the target.",
      "Review public DNS, historical DNS, WHOIS, and passive DNS relationships.",
      "Use search engines for indexed pages, documents, and references to the organisation.",
      "Query internet-wide search engines for services, certificates, titles, and technologies.",
      "Read URLScan and other public scan records for URLs, resources, and redirect chains.",
      "Search public code and issues for hostnames, API paths, and configuration references.",
      "Collect historical URLs and pages from web archives.",
      "Enrich the inventory with third-party intelligence such as VirusTotal relationships.",
    ],
    signals: [
      {
        label: "Passive",
        body: "Queries a third-party dataset. The target does not receive the request. Good first pass and usually safer.",
      },
      {
        label: "Active",
        body: "Sends DNS or HTTP traffic to the target. More current, but requires scope confirmation and rate awareness.",
      },
    ],
    tools: [
      {
        name: "crt.sh",
        role: "Certificate Transparency search. Reveals certificate names and SAN entries, including names that no longer resolve.",
        href: "https://crt.sh/",
        command:
          "curl -s 'https://crt.sh/?q=%25.example.com&output=json' \\\n  | jq -r '.[].name_value' \\\n  | sed 's/^\\*\\.//' \\\n  | sort -u",
        caveat: "A wildcard certificate shows *.example.com, not the individual hosts behind it.",
      },
      {
        name: "SecurityTrails",
        role: "Historical and current DNS data, including subdomains, records, WHOIS, and IP history.",
        href: "https://securitytrails.com/",
        command:
          "curl -s -H \"APIKEY: $SECURITYTRAILS_API_KEY\" \\\n  \"https://api.securitytrails.com/v1/domain/example.com/subdomains\" \\\n  | jq -r '.subdomains[]' \\\n  | sed 's/$/.example.com/' \\\n  | sort -u",
        caveat: "History depth and API quotas depend on the plan, and old names may not resolve today.",
      },
      {
        name: "Shodan",
        role: "Internet-wide service index. Useful for certificate names, exposed services, titles, products, and organisation pivots.",
        href: "https://www.shodan.io/",
        command: "shodan domain example.com\nshodan search 'hostname:example.com'",
        caveat: "Shodan sees what its scanners observed; banners can be stale or belong to shared infrastructure.",
      },
      {
        name: "FOFA",
        role: "Cyberspace search engine with domain, certificate, title, body, IP, port, and protocol queries.",
        href: "https://fofa.info/",
        command: 'domain="example.com" && port="443"',
        caveat: "Coverage varies by region, and some query features require an account or credits.",
      },
      {
        name: "URLScan",
        role: "Public scan archive containing page URLs, requests, response headers, cookies, DOM data, and screenshots.",
        href: "https://urlscan.io/",
        command:
          "curl -s 'https://urlscan.io/api/v1/search/?q=domain:example.com&size=100' \\\n  | jq -r '.results[].page.url' \\\n  | sort -u",
        caveat: "Only submitted URLs are present, and scans can be old, partial, or blocked by the site.",
      },
      {
        name: "AlienVault OTX",
        role: "Community threat-intelligence platform with passive DNS, URLs, and indicators.",
        href: "https://otx.alienvault.com/",
        command:
          "curl -s 'https://otx.alienvault.com/api/v1/indicators/domain/example.com/passive_dns' \\\n  | jq -r '.passive_dns[].hostname' \\\n  | sort -u",
        caveat: "Coverage and quality vary, and a hostname in OTX is not proof of ownership.",
      },
      {
        name: "Wayback Machine",
        role: "Historical web archive. The CDX API returns URLs that were seen under a domain, including old pages and parameters.",
        href: "https://web.archive.org/",
        command:
          "curl -s 'https://web.archive.org/cdx/search/cdx?url=example.com/*&output=json&collapse=urlkey&fl=original&limit=1000' \\\n  | jq -r '.[1:][] | .[0]' \\\n  | sed -E 's#^https?://##; s#/.*$##' \\\n  | sort -u",
        caveat: "The archive is incomplete and can contain old, third-party, or personal data.",
      },
      {
        name: "GitHub search",
        role: "Public repositories, issues, and gists often mention hostnames, API paths, configuration, and architecture.",
        href: "https://github.com/search",
        command: 'org:example-org "example.com"\npath:config "example.com"',
        caveat: "A string can be an example, a placeholder, or a fork. Never use a credential you find.",
      },
      {
        name: "Google",
        role: "General web index for public pages, documents, and references. Search operators narrow results to a domain or page type.",
        href: "https://www.google.com/",
        command: "site:example.com -www\nsite:example.com filetype:pdf\nsite:example.com inurl:login",
        caveat: "A dork finds indexed content, not vulnerabilities. Results are ranked, personalized, and incomplete.",
      },
      {
        name: "VirusTotal",
        role: "Passive DNS, certificate, WHOIS, URL, and relationship intelligence aggregated from many sources.",
        href: "https://www.virustotal.com/",
        caveat: "Free API quotas are strict, and historical or shared-infrastructure data can mislead.",
      },
    ],
    code: [
      {
        title: "Keep every source separate",
        body: `recon/example.com/raw/
├── crt.txt
├── securitytrails.txt
├── shodan.txt
├── urlscan.txt
├── otx.txt
├── wayback-urls.txt
├── github-notes.md
└── virustotal.txt`,
        note: "Raw files are evidence. Do not overwrite them with normalized or filtered versions.",
      },
    ],
    note: {
      tone: "info",
      title: "Why passive reconnaissance comes first",
      body: "It gives a wide, low-impact view of the organisation before any active request. It exposes forgotten hostnames, historical URLs, and third-party relationships that a single scan would miss, and it helps separate the target's infrastructure from shared services. Passive data is still only a lead: it must be validated later.",
    },
    output: "One raw file per source, a timestamped query log, and a growing candidate list with provenance.",
    gate: "At least three independent passive sources have been queried, and every source is saved before normalization.",
  },
  {
    id: "phase-03",
    index: "03",
    title: "Subdomain Enumeration",
    kicker: "Combine overlapping sources instead of trusting one.",
    stage: "Discover",
    summary:
      "Subdomain enumeration expands the attack surface beyond the main website. Passive sources, certificate data, search indexes, and optional active techniques each see a different slice of the target. I combine them, keep the source for every result, and treat the output as candidates rather than confirmed assets.",
    objectives: [
      "Query Certificate Transparency, passive DNS, internet scanners, URL indexes, and search engines.",
      "Use Assetfinder as a fast first pass and Amass when deeper collection is justified.",
      "Use Sublist3r as a supplemental legacy source, not as the only source.",
      "Add targeted brute force or permutations only when the program allows active DNS traffic.",
      "Preserve raw output and merge results without losing which source produced each name.",
      "Check for wildcard DNS before trusting brute-force results.",
    ],
    signals: [
      {
        label: "Coverage differs",
        body: "CT sees certificates, archives see URLs, scanners see services, and search engines see indexed pages. No single source is complete.",
      },
      {
        label: "Wildcard warning",
        body: "If a random name resolves, brute-force results are unreliable until the wildcard response is understood.",
      },
    ],
    tools: [
      {
        name: "SecurityTrails",
        role: "Historical and current DNS records. Good for names that no longer resolve and for reviewing IP history.",
        href: "https://securitytrails.com/",
        command:
          "curl -s -H \"APIKEY: $SECURITYTRAILS_API_KEY\" \\\n  \"https://api.securitytrails.com/v1/domain/example.com/subdomains\" \\\n  | jq -r '.subdomains[]' \\\n  | sed 's/$/.example.com/' \\\n  | sort -u",
        caveat: "API plans differ, and historical names may be stale.",
      },
      {
        name: "crt.sh",
        role: "Certificate Transparency search. A strong free source for SAN hostnames and certificate history.",
        href: "https://crt.sh/",
        command:
          "curl -s 'https://crt.sh/?q=%25.example.com&output=json' \\\n  | jq -r '.[].name_value' \\\n  | sed 's/^\\*\\.//' \\\n  | sort -u",
        caveat: "Wildcard certificates do not reveal the actual subdomains, and crt.sh can be slow.",
      },
      {
        name: "Assetfinder",
        role: "Fast first-pass discovery using several public sources. Small, simple, and easy to pipe into other tools.",
        href: "https://github.com/tomnomnom/assetfinder",
        command:
          "go install github.com/tomnomnom/assetfinder@latest\nassetfinder --subs-only example.com > raw/assetfinder.txt",
        caveat: "It only queries the sources it implements and does not validate DNS or HTTP.",
      },
      {
        name: "Amass",
        role: "Deeper attack-surface mapping across DNS, certificates, APIs, scraping, and optional permutations.",
        href: "https://github.com/owasp-amass/amass",
        command:
          "# Passive collection is the default\namass enum -d example.com -dir amass-out\n\n# Print names from the graph database\namass subs -d example.com -names -dir amass-out",
        caveat: "Active and brute-force modes are noisy. Use them only with explicit permission. On Windows PowerShell, set $env:CGO_ENABLED = \"0\" before a source install.",
      },
      {
        name: "Sublist3r",
        role: "Older Python enumerator that queries search engines and public sources, with optional brute force.",
        href: "https://github.com/aboul3la/Sublist3r",
        command:
          "git clone https://github.com/aboul3la/Sublist3r.git\ncd Sublist3r\npython -m pip install -r requirements.txt\npython sublist3r.py -d example.com -o sublist3r.txt",
        caveat: "Some search engines block automated queries, and the project is not actively maintained.",
      },
      {
        name: "AlienVault OTX",
        role: "Passive DNS enrichment. Adds hostnames observed by the OTX community.",
        href: "https://otx.alienvault.com/",
        command:
          "curl -s 'https://otx.alienvault.com/api/v1/indicators/domain/example.com/passive_dns' \\\n  | jq -r '.passive_dns[].hostname' \\\n  | sort -u",
        caveat: "Records can be old, unrelated, or owned by a third party.",
      },
      {
        name: "Shodan",
        role: "DNS and service observations from internet-wide scanning. Useful for certificate and hostname pivots.",
        href: "https://www.shodan.io/",
        command:
          "curl -s \"https://api.shodan.io/dns/domain/example.com?key=$SHODAN_API_KEY\" \\\n  | jq -r '.data[].subdomain' \\\n  | grep -v '^$' \\\n  | sed 's/$/.example.com/' \\\n  | sort -u",
        caveat: "Results reflect what Shodan observed, not current authoritative DNS.",
      },
      {
        name: "URLScan",
        role: "Public scans often include hostnames, JavaScript files, redirects, and resources that DNS alone will not show.",
        href: "https://urlscan.io/",
        command:
          "curl -s 'https://urlscan.io/api/v1/search/?q=domain:example.com&size=100' \\\n  | jq -r '.results[].page.domain' \\\n  | sort -u",
        caveat: "Only URLs that someone submitted are present.",
      },
      {
        name: "Other sources",
        role: "JLDC, c99, Shrewdeye, VirusTotal, and the Wayback Machine are useful supplemental checks. Treat availability and terms as changeable.",
        caveat: "Community services can disappear, change APIs, or return stale and shared names. Never rely on one of them alone.",
      },
    ],
    code: [
      {
        title: "Combine, normalize, and deduplicate",
        body: `cat recon/example.com/raw/*.txt \\
  | tr '[:upper:]' '[:lower:]' \\
  | sed -E 's#^https?://##; s#/.*$##; s#:[0-9]+$##; s#^\\*\\.##; s#\\.$##' \\
  | grep -E '^[a-z0-9._-]+$' \\
  | sort -u > recon/example.com/subs.txt

wc -l recon/example.com/subs.txt`,
        note: "This is a candidate list. Scope filtering and DNS validation are separate steps.",
      },
    ],
    note: {
      tone: "warning",
      title: "Active modes need active permission",
      body: "Amass -active, Amass -brute, Sublist3r brute force, and large DNS wordlists send traffic. Some programs prohibit them entirely. Check the policy before adding active enumeration, and use a local lab for practice.",
    },
    output: "A deduplicated candidate list, raw source files, and a note of which sources were queried.",
    gate: "At least three sources are represented, duplicates are removed, wildcard DNS is checked, and scope status is still pending review.",
  },
  {
    id: "phase-04",
    index: "04",
    title: "Data Normalization",
    kicker: "Turn a pile of names into an inventory you can reason about.",
    stage: "Discover",
    summary:
      "Different sources return different shapes: URLs, wildcard names, mixed case, ports, duplicates, and related domains. Normalization makes the data comparable. I keep raw files untouched, create a clean hostname list, separate domains from subdomains and IPs, and attach the discovery source to every asset.",
    objectives: [
      "Lowercase hostnames and remove schemes, paths, ports, fragments, wildcard prefixes, and trailing dots.",
      "Remove exact duplicates while preserving a separate list of IP addresses and domains.",
      "Keep one raw file per source and derive normalized files from them.",
      "Add a source column so any hostname can be traced back to the query that found it.",
      "Scope-filter manually after normalization; do not let a regex make the final decision.",
    ],
    signals: [
      { label: "Domains", body: "Registered domains such as example.com. Useful for ownership and wildcard review." },
      { label: "Subdomains", body: "Hostnames such as api.example.com. The main candidates for live-host validation." },
      { label: "IP addresses", body: "Resolved addresses and ranges. Separate them so shared hosting and CDN relationships are visible." },
      { label: "Provenance", body: "The source file, query, and timestamp behind every name. Without it, a result cannot be defended." },
    ],
    tools: [
      {
        name: "anew",
        role: "Appends only new lines to an existing list. Useful for incremental collection without rebuilding everything.",
        href: "https://github.com/tomnomnom/anew",
        command: "cat new-results.txt | anew recon/example.com/subs.txt",
        caveat: "It removes duplicates but does not normalize the values for you.",
      },
      {
        name: "sort / sed / tr",
        role: "Small shell utilities for deterministic cleanup. The pipeline should be written down and repeatable.",
        caveat: "A cleanup pipeline can silently remove real assets. Inspect the input and output counts.",
      },
      {
        name: "dnsx",
        role: "Fast DNS resolution for a hostname list. Separates names that answer from historical or dead entries.",
        href: "https://github.com/projectdiscovery/dnsx",
        command:
          "go install github.com/projectdiscovery/dnsx/cmd/dnsx@latest\ndnsx -l recon/example.com/subs.txt -silent > recon/example.com/resolved.txt",
        caveat: "Resolution is not an HTTP check, and wildcard DNS can create false positives.",
      },
    ],
    code: [
      {
        title: "A reproducible workspace",
        body: `recon/example.com/
├── raw/                 # one file per source, never edited
├── subs.txt             # normalized, deduplicated names
├── resolved.txt         # names with DNS answers
├── live.txt             # HTTP-validated hosts
├── scope.csv            # in, out, third party, unknown
├── assets.csv           # the working inventory
└── notes.md             # decisions, timestamps, open questions`,
        note: "Normalized files are derived. If a filter is wrong, rebuild it from raw data instead of re-running every source.",
      },
    ],
    output: "Clean hostname lists, separate IP and domain lists, and an inventory with source and scope columns.",
    gate: "A reviewer can trace any surviving asset to a raw source and explain why it was kept.",
  },
  {
    id: "phase-05",
    index: "05",
    title: "Live Host Discovery",
    kicker: "Separate names that resolve from services that actually respond.",
    stage: "Validate",
    summary:
      "A DNS record does not mean a website exists. Live-host discovery asks whether a hostname responds over HTTP or HTTPS, what status and title it returns, where it redirects, which technologies it claims, and whether the final destination is still in scope. This is the first phase that sends traffic to the target.",
    objectives: [
      "Resolve candidates and clearly separate DNS-live from HTTP-live hosts.",
      "Probe both HTTP and HTTPS where appropriate, with conservative concurrency and rate limits.",
      "Record status codes, redirect targets, page titles, server headers, technologies, IPs, and CNAMEs.",
      "Treat 401, 403, and redirect-to-login responses as potentially interesting, not as failures.",
      "Check every redirect target and final hostname against scope before following it.",
      "Save structured output so later phases can filter and compare it.",
    ],
    signals: [
      { label: "200", body: "A page is served. Inspect the title, content, and application behaviour." },
      { label: "301 / 302", body: "A redirect. Check the Location header and whether the final host is still in scope." },
      { label: "401 / 403", body: "Authentication or access control. Often more interesting than a generic landing page." },
      { label: "404", body: "May be a default vhost, a custom 404, or a real route with a missing resource." },
      { label: "5xx", body: "A server or upstream error. A clue about architecture, not proof of vulnerability." },
      { label: "429", body: "Rate limiting. Slow down immediately and re-check the program's request limits." },
    ],
    tools: [
      {
        name: "dnsx",
        role: "Fast DNS resolution. Keeps the validation pipeline focused on names that actually answer.",
        href: "https://github.com/projectdiscovery/dnsx",
        command: "dnsx -l subs.txt -silent -o resolved.txt",
        caveat: "A DNS answer says nothing about HTTP, TLS, or ownership.",
      },
      {
        name: "httpx",
        role: "HTTP toolkit that probes hosts, follows redirects, extracts titles and technologies, and outputs structured data.",
        href: "https://github.com/projectdiscovery/httpx",
        command:
          "httpx -l subs.txt \\\n  -sc -title -td -ip -cname -location \\\n  -t 25 -rl 50 \\\n  -silent -o live.txt",
        caveat: "Output fields and format can change between releases. Inspect JSON before writing parsers.",
      },
      {
        name: "httpx JSON",
        role: "Stable structured output for automation, reporting, and later comparisons.",
        href: "https://docs.projectdiscovery.io/tools/httpx/",
        command:
          "httpx -l subs.txt -json -silent -o live.jsonl\nhead -n 1 live.jsonl | jq",
        caveat: "Field names vary by version. Check one record before building a pipeline.",
      },
    ],
    code: [
      {
        title: "Probe politely and keep the evidence",
        body: `httpx -l subs.txt \\
  -sc -title -td -ip -cname -location \\
  -t 25 -rl 50 \\
  -silent -o live.txt

grep -E '\\[(200|204|301|302|307|308|401|403|405)\\]' live.txt \\
  > live-interesting.txt`,
        note: "A single request per host is usually enough for validation. Do not turn validation into fuzzing.",
      },
    ],
    note: {
      tone: "warning",
      title: "Following a redirect can leave scope",
      body: "A target host may redirect to a third-party identity provider, CDN, or SaaS login page. Record the target, but do not test the destination unless it is explicitly in scope.",
    },
    output: "A live-host table, a JSONL evidence file, and a separate list of redirects that need scope review.",
    gate: "Every live host has a status, final URL, scope decision, and a reason for staying in the testing queue.",
  },
  {
    id: "phase-06",
    index: "06",
    title: "Virtual Host Discovery",
    kicker: "Find applications that share an IP but not a public DNS name.",
    stage: "Validate",
    summary:
      "Name-based virtual hosting lets one server serve many applications based on the HTTP Host header and TLS SNI. A hostname can be reachable even when it has no public DNS record. VHost discovery is useful on authorised shared infrastructure, but it is also one of the easiest ways to touch a third party by accident.",
    objectives: [
      "Understand the difference between HTTP Host routing and TLS SNI routing.",
      "Capture a baseline response from the IP and from a known in-scope hostname.",
      "Collect a small candidate list from certificates, JavaScript, documentation, and current DNS data.",
      "Compare status, response size, body hash, title, headers, cookies, and redirect target.",
      "Verify a candidate with curl --resolve or a temporary hosts-file entry before calling it real.",
      "Record the evidence and scope decision for every candidate.",
    ],
    signals: [
      { label: "Status", body: "200, 301, 401, 403, and 404 can all be meaningful. A different status is a lead, not proof." },
      { label: "Body size", body: "A different length often indicates a different application, but a custom 404 can look similar." },
      { label: "Body hash", body: "Hashing the response catches identical content hiding behind different headers." },
      { label: "TLS certificate", body: "The CN and SANs can reveal the default vhost, another app, or a shared certificate." },
    ],
    tools: [
      {
        name: "curl",
        role: "Manual baseline and verification. --resolve sends the request to a chosen IP while preserving the hostname for Host and SNI.",
        href: "https://curl.se/",
        command:
          "curl -sS -I -H 'Host: admin.example.com' http://10.10.10.10/\n\ncurl -sS --resolve admin.example.com:443:10.10.10.10 \\\n  https://admin.example.com/ -I",
        caveat: "A successful response does not prove the hostname is owned by the target or in scope.",
      },
      {
        name: "ffuf",
        role: "Fast Host-header fuzzing with baseline-size filtering and conservative rate controls.",
        href: "https://github.com/ffuf/ffuf",
        command:
          "ffuf -w vhosts.txt \\\n  -u http://10.10.10.10/ \\\n  -H 'Host: FUZZ.example.com' \\\n  -fs 1234 \\\n  -rate 20 -t 10",
        caveat: "Replace 1234 with the measured baseline size. Shared IPs require explicit permission.",
      },
      {
        name: "Gobuster",
        role: "VHost mode with domain appending and baseline-length exclusion.",
        href: "https://github.com/OJ/gobuster",
        command:
          "gobuster vhost \\\n  -u http://10.10.10.10 \\\n  -w vhosts.txt \\\n  --append-domain \\\n  --domain example.com \\\n  --exclude-length 1234",
        caveat: "Flags can change between releases. Verify with gobuster vhost --help.",
      },
      {
        name: "OpenSSL",
        role: "Inspect the certificate presented for a specific SNI value.",
        href: "https://www.openssl.org/",
        command:
          "openssl s_client -connect 10.10.10.10:443 \\\n  -servername admin.example.com -brief",
        caveat: "A certificate mismatch may simply mean the vhost is not configured for TLS.",
      },
    ],
    code: [
      {
        title: "Capture a baseline before fuzzing",
        body: `curl -sS -I http://10.10.10.10/
curl -sS -I -H 'Host: www.example.com' http://10.10.10.10/

for h in www admin api; do
  printf '%-8s ' "$h"
  curl -sS -H "Host: $h.example.com" http://10.10.10.10/ | sha256sum
done`,
        note: "If every candidate matches the baseline, you have found the default vhost, not a hidden application.",
      },
    ],
    note: {
      tone: "warning",
      title: "Shared IPs are not automatically in scope",
      body: "One IP can host many organisations. A vhost candidate on a shared address is not authorisation to test it. Confirm that the hostname belongs to the target, keep the candidate list small, and stop if the program does not allow Host-header fuzzing.",
    },
    output: "A vhost candidate table with status, size, hash, title, certificate clue, evidence, and scope status.",
    gate: "Every candidate has been verified against a baseline and either confirmed, rejected, or marked out of scope.",
  },
  {
    id: "phase-07",
    index: "07",
    title: "URL Discovery",
    kicker: "Turn hosts into entry points by combining history and current behaviour.",
    stage: "Validate",
    summary:
      "A subdomain tells me a host exists. A URL tells me what lives on it. URL discovery combines historical archives, current crawling, JavaScript extraction, and parameter views. Historical collection and active crawling answer different questions, so I keep their outputs separate before merging them into a testing queue.",
    objectives: [
      "Collect historical URLs from the Wayback Machine, Common Crawl, OTX, URLScan, and other archives.",
      "Crawl only confirmed, in-scope live hosts, with depth and rate limits.",
      "Extract JavaScript URLs and endpoint paths for the next phase.",
      "Merge duplicates without losing the source that produced each URL.",
      "Build focused views for parameters, file extensions, and host-specific routes.",
      "Validate current status before treating an archived URL as live.",
    ],
    signals: [
      {
        label: "Historical collection",
        body: "Archives and URL indexes show what existed in the past. Broad and fast, but old paths may be gone.",
      },
      {
        label: "Active crawling",
        body: "A crawler follows current links and forms. Current and context-aware, but it can miss unlinked or authenticated content.",
      },
    ],
    tools: [
      {
        name: "waybackurls",
        role: "Fast historical URL collection from the Wayback Machine, Common Crawl, and VirusTotal when configured.",
        href: "https://github.com/tomnomnom/waybackurls",
        command:
          "go install github.com/tomnomnom/waybackurls@latest\ncat domains.txt | waybackurls > raw/waybackurls.txt",
        caveat: "Sources are fixed, results can be incomplete, and no status code is returned.",
      },
      {
        name: "GAU",
        role: "Historical URL aggregation across OTX, Wayback, Common Crawl, and URLScan.",
        href: "https://github.com/lc/gau",
        command:
          "go install github.com/lc/gau/v2/cmd/gau@latest\ngau example.com --subs --threads 5 --o raw/gau.txt",
        caveat: "Provider coverage varies and output can be noisy or rate-limited.",
      },
      {
        name: "Katana",
        role: "Modern crawler with standard and headless modes, JavaScript crawling, and known-file parsing.",
        href: "https://github.com/projectdiscovery/katana",
        command:
          "katana -list live-hosts.txt -d 3 -jc -kf all \\\n  -silent -o raw/katana.txt\n\nkatana -u https://example.com -headless -d 2 \\\n  -silent -o raw/katana-headless.txt",
        caveat: "Headless mode needs Chrome/Chromium and is heavier. Depth and scope settings matter.",
      },
      {
        name: "GoSpider",
        role: "Go crawler that extracts links, parses robots.txt and sitemaps, and can include third-party URL sources.",
        href: "https://github.com/jaeles-project/gospider",
        command:
          "go install github.com/jaeles-project/gospider@latest\ngospider -S live-hosts.txt -d 2 -c 10 -t 5 -o gospider-out",
        caveat: "--other-source can return historical or out-of-scope URLs. Validate before use.",
      },
      {
        name: "Hakrawler",
        role: "Fast stdin/stdout crawler for quick URL and JavaScript collection from live hosts.",
        href: "https://github.com/hakluke/hakrawler",
        command:
          "go install github.com/hakluke/hakrawler@latest\ncat live-hosts.txt | hakrawler -d 2 -subs -u > raw/hakrawler.txt",
        caveat: "Less JavaScript coverage than modern headless crawlers.",
      },
      {
        name: "Waymore",
        role: "Deep historical collection across multiple archives, with the option to download archived responses.",
        href: "https://github.com/xnl-h4ck3r/waymore",
        command:
          "python -m pip install waymore\nwaymore -i example.com -mode U -oU raw/waymore.txt",
        caveat: "Intentionally slow, can be rate-limited, and can create large output directories.",
      },
    ],
    code: [
      {
        title: "Keep history and crawling separate",
        body: `# Historical collection
gau example.com --subs --threads 5 > raw/gau.txt
cat domains.txt | waybackurls > raw/waybackurls.txt
waymore -i example.com -mode U -oU raw/waymore.txt

# Crawl confirmed, in-scope live hosts only
katana -list live-hosts.txt -d 3 -jc -kf all -silent > raw/katana.txt

# Merge, deduplicate, and build focused views
cat raw/*.txt | sort -u > urls.txt
grep -E '\\?.+=' urls.txt | sort -u > with-params.txt`,
        note: "Do not crawl a third-party CDN or a host that has not passed scope and live-host validation.",
      },
    ],
    note: {
      tone: "warning",
      title: "A historical URL is a lead, not a live endpoint",
      body: "Archived URLs may return 404, redirect, or belong to an old third-party integration. Validate each high-value URL with a minimal authorised request before testing it.",
    },
    output: "A deduplicated URL inventory, source files, a parameter view, and a host-by-host breakdown.",
    gate: "Historical and active results are labelled, out-of-scope hosts are removed, and the testing queue is prioritised.",
  },
  {
    id: "phase-08",
    index: "08",
    title: "JavaScript Analysis",
    kicker: "Read the client-side code that describes the application's real API.",
    stage: "Validate",
    summary:
      "Modern applications place a large amount of routing, configuration, and API logic in the browser. JavaScript analysis can reveal endpoints, hidden routes, feature flags, parameters, and third-party integrations that HTML never links to. It also produces a large amount of noise, so every result needs manual classification.",
    objectives: [
      "Collect JavaScript URLs with subjs or a JavaScript-aware crawler.",
      "Download only in-scope files and record the source URL and hash.",
      "Extract endpoints, routes, HTTP methods, and parameter names with more than one technique.",
      "Review source maps when they are publicly served and within scope.",
      "Classify candidate secrets without using them; report exposure through the program.",
      "Validate endpoints manually with minimal requests and an owned test account.",
    ],
    signals: [
      { label: "API endpoints", body: "Paths such as /api/v1/users or a separate API hostname. New testing surface." },
      { label: "Application routes", body: "Client-side routes such as /admin, /beta, or /internal/reports that may not be linked." },
      { label: "Parameters", body: "Query and body keys such as userId, redirect, file, and next. Input points for later testing." },
      { label: "Sensitive strings", body: "Candidate keys and tokens require classification. A regex match is not proof of a live secret." },
    ],
    tools: [
      {
        name: "LinkFinder",
        role: "Regex and beautifier-based endpoint extraction from JavaScript files, with a CLI or HTML report.",
        href: "https://github.com/GerbenJavado/LinkFinder",
        command:
          "python linkfinder.py \\\n  -i https://example.com/static/app.js -o cli\n\npython linkfinder.py \\\n  -i 'js/*.js' -r '^/api/' -o cli",
        caveat: "Regex extraction produces false positives and misses dynamically constructed URLs.",
      },
      {
        name: "SecretFinder",
        role: "Pattern-based scan for API keys, tokens, JWTs, private keys, and other candidate secrets.",
        href: "https://github.com/m4ll0k/SecretFinder",
        command:
          "python3 SecretFinder.py \\\n  -i https://example.com/static/app.js -o cli",
        caveat: "Public client identifiers, examples, and revoked tokens all match. Never use a discovered credential.",
      },
      {
        name: "JSFinder",
        role: "Extracts URLs and subdomains from JavaScript, with an optional one-level-deep crawl.",
        href: "https://github.com/Threezh1/JSFinder",
        command:
          "python JSFinder.py -u https://example.com \\\n  -d -ou jsfinder-urls.txt -os jsfinder-subs.txt",
        caveat: "An older tool with limited maintenance. Deep mode is slow and output can include third parties.",
      },
      {
        name: "jsluice",
        role: "Syntax-aware Go tool for URLs, paths, parameters, and candidate secrets. Output is JSONL, which is easy to automate.",
        href: "https://github.com/BishopFox/jsluice",
        command:
          "go install github.com/BishopFox/jsluice/cmd/jsluice@latest\n\njsluice urls app.js -R https://example.com/ -S | jq\njsluice secrets app.js | jq",
        caveat: "Dynamic values become EXPR, and secret detection still needs manual classification.",
      },
      {
        name: "subjs",
        role: "Isolates JavaScript file URLs from a URL or hostname list so they can be downloaded and analysed.",
        href: "https://github.com/lc/subjs",
        command:
          "go install github.com/lc/subjs@latest\ncat urls.txt | subjs > js-urls.txt",
        caveat: "Only finds scripts referenced by pages it can fetch. Inline scripts are not separate files.",
      },
    ],
    code: [
      {
        title: "Extract structured endpoints",
        body: `jsluice urls downloaded/*.js \\
  > endpoints.jsonl

jq -r '.url' endpoints.jsonl \\
  | sort -u > endpoints.txt

jq -r '[.url, (.queryParams // [] | join(","))] | @tsv' \\
  endpoints.jsonl | sort -u > endpoint-params.tsv`,
        note: "Keep the source file and line number beside every endpoint. An extracted path without context is hard to defend.",
      },
    ],
    note: {
      tone: "warning",
      title: "Never use a discovered credential",
      body: "If a key, token, password, or private key appears to be real, do not authenticate with it, do not access data, and do not share it. Record a redacted preview, stop, and report it through the program's channel.",
    },
    output: "A JavaScript inventory, extracted endpoint and parameter lists, and a redacted secret-review note.",
    gate: "Every interesting endpoint has been checked for scope, response, authentication, and whether it is a real application route.",
  },
  {
    id: "phase-09",
    index: "09",
    title: "Port & Service Discovery",
    kicker: "Understand what is reachable beyond the web application.",
    stage: "Validate",
    summary:
      "Subdomain and URL work focuses on web applications. Port and service discovery asks whether the same host exposes SSH, a database, an admin panel, or another service. It expands the attack surface, but it is also noisy and easy to misuse. I keep scans narrow, slow, and strictly inside the authorised scope.",
    objectives: [
      "Identify exposed services on in-scope hosts, not entire cloud provider ranges.",
      "Interpret open, closed, filtered, and ambiguous port states correctly.",
      "Use service and version detection as a clue, never as vulnerability proof.",
      "Prioritise web-facing assets and services that change the risk picture.",
      "Record the IP, port, protocol, service, version clue, and scope status.",
      "Stop when an IP is shared, third-party, or the program prohibits port scanning.",
    ],
    signals: [
      { label: "Open", body: "A service accepted the probe. Identify it, scope it, and decide whether it belongs in the test plan." },
      { label: "Closed", body: "The host responded but no service is listening. Usually not interesting." },
      { label: "Filtered", body: "A firewall or filter blocked the probe. Could be protected; do not assume it is absent." },
      { label: "Open | filtered", body: "Ambiguous, especially with UDP. Treat cautiously and verify with another method." },
    ],
    tools: [
      {
        name: "Nmap",
        role: "Network mapper for host discovery, port scanning, service/version detection, and controlled NSE scripts.",
        href: "https://nmap.org/",
        command:
          "nmap -sT -Pn -p 22,80,443,8080 \\\n  --max-rate 10 --max-retries 1 --host-timeout 60s \\\n  -oN nmap.txt -oX nmap.xml 127.0.0.1",
        caveat: "A full -p- scan, -T4/-T5, and vuln scripts are not beginner defaults. Use them only with explicit permission.",
      },
      {
        name: "naabu",
        role: "Fast port enumeration for larger authorised ranges, with rate and port controls.",
        href: "https://github.com/projectdiscovery/naabu",
        command: "naabu -host 127.0.0.1 -p 22,80,443,8080 -rate 10 -silent",
        caveat: "Speed increases the chance of disruption. Keep the port list and rate small.",
      },
      {
        name: "httpx",
        role: "Re-check HTTP services found on non-standard ports and collect status, title, and technology data.",
        href: "https://github.com/projectdiscovery/httpx",
        command:
          "httpx -l service-hosts.txt \\\n  -ports 8080,8443 -sc -title -td -silent",
        caveat: "Only probe services that are in scope and allowed by the program.",
      },
    ],
    code: [
      {
        title: "Start with the local lab",
        body: `nmap -sT -Pn -p 80,443,8080 127.0.0.1

nmap -sT -sV --version-light \\
  -p 80,443,8080 127.0.0.1`,
        note: "Practise on 127.0.0.1 or a container you control. Do not scan public hosts without authorisation.",
      },
    ],
    note: {
      tone: "warning",
      title: "An open port is not a vulnerability",
      body: "It is a service that needs to be understood, scoped, and tested appropriately — or left alone. Do not exploit, brute force, or access a service just because it is reachable.",
    },
    output: "A service inventory with IP, port, protocol, service guess, version clue, evidence, and scope decision.",
    gate: "Every scanned host and port was explicitly authorised, and every service is either in the map or marked out of scope.",
  },
  {
    id: "phase-10",
    index: "10",
    title: "Content Discovery",
    kicker: "Find unlinked paths without drowning in false positives.",
    stage: "Validate",
    summary:
      "Crawling follows links that exist. Content discovery guesses names and checks whether they exist. It can find admin panels, backups, API documentation, default files, and forgotten routes, but it is noisy and active. I start with a baseline, a small wordlist, a conservative rate, and a clear stop condition.",
    objectives: [
      "Request a known path, a random path, and the root to establish a baseline.",
      "Start with a small general wordlist, then move to technology-specific or custom lists.",
      "Interpret status, size, words, lines, title, and body, not just 200 versus 404.",
      "Filter soft 404s, catch-all routes, WAF pages, and redirect-to-login responses.",
      "Use conservative concurrency and a request-rate limit.",
      "Record interesting paths with evidence and a next safe action.",
    ],
    signals: [
      { label: "200", body: "Candidate exists. Inspect the body before calling it a real resource." },
      { label: "301 / 302", body: "Redirect. Follow Location only if the target stays in scope." },
      { label: "401 / 403", body: "Protected resource or access control. Often worth manual review." },
      { label: "404 / soft 404", body: "A custom 200 page can pretend to be a hit. Compare size, title, and body hash." },
      { label: "429", body: "You are being rate-limited. Slow down or stop." },
      { label: "500", body: "Server error. Misconfiguration or application bug; treat as a clue." },
    ],
    tools: [
      {
        name: "ffuf",
        role: "Fast web fuzzer that replaces FUZZ in a URL, header, or body with wordlist entries.",
        href: "https://github.com/ffuf/ffuf",
        command:
          "ffuf -u http://127.0.0.1:8080/FUZZ \\\n  -w words.txt \\\n  -mc 200,204,301,302,307,308,401,403,405 \\\n  -fs 1234 -rate 20 -t 10 \\\n  -o ffuf.json -of json",
        caveat: "Replace the baseline size. Recursion and extension fuzzing multiply traffic quickly.",
      },
      {
        name: "dirsearch",
        role: "Python path scanner with a default wordlist, recursive mode, and simple filtering.",
        href: "https://github.com/maurosoria/dirsearch",
        command:
          "python3 dirsearch.py -u http://127.0.0.1:8080 \\\n  -e php,html,js --exclude-status=404",
        caveat: "Current releases require Python 3.11 or newer. Recursion can wander out of scope.",
      },
      {
        name: "SecLists",
        role: "Curated wordlists for general discovery, technology-specific testing, and custom candidate generation.",
        href: "https://github.com/danielmiessler/SecLists",
        caveat: "Quality matters more than size. Start small and measure the baseline.",
      },
    ],
    code: [
      {
        title: "Measure a miss before fuzzing",
        body: `curl -sS -o /dev/null -w '%{http_code} %{size_download}\\n' \\
  http://127.0.0.1:8080/

curl -sS -o /dev/null -w '%{http_code} %{size_download}\\n' \\
  http://127.0.0.1:8080/this-path-should-not-exist-12345

ffuf -u http://127.0.0.1:8080/FUZZ \\
  -w words.txt -mc 200,301,302,403 \\
  -rate 20 -t 10`,
        note: "If every unknown path returns the same size, filter that size before trusting the results.",
      },
    ],
    note: {
      tone: "warning",
      title: "Forced browsing is active testing",
      body: "Use it only on in-scope assets, with a small first wordlist, a conservative request rate, and a stop condition. Aggressive fuzzing can trigger WAFs, fill logs, or disrupt a service.",
    },
    output: "A path inventory with status, size, title, evidence, scope, and a manual-review decision.",
    gate: "The baseline is understood, false positives are filtered, and no discovered file has been downloaded beyond proof.",
  },
  {
    id: "phase-11",
    index: "11",
    title: "Attack Surface Mapping",
    kicker: "Connect the evidence into one model another tester can use.",
    stage: "Synthesise",
    summary:
      "A folder of output is not an attack surface. Mapping connects domains, subdomains, IPs, services, technologies, URLs, parameters, JavaScript, and application behaviour. The goal is a stable, evidence-backed inventory that makes relationships visible and turns discovery into a focused testing plan.",
    objectives: [
      "Assign stable IDs to every asset so it can be referenced consistently.",
      "Connect each hostname to its IPs, services, technologies, URLs, and JavaScript files.",
      "Separate asset, endpoint, parameter, service, and JavaScript inventories.",
      "Record source, first seen, last seen, confidence, and scope for every entry.",
      "Prioritise by scope certainty, exposure, authentication, business function, data sensitivity, and freshness.",
      "Write a short interesting list where each item has a hypothesis, not just a name.",
    ],
    signals: [
      { label: "Domain → subdomain", body: "Ownership and hierarchy. Keep the parent domain and the discovery source." },
      { label: "Subdomain → IP", body: "Resolution and shared infrastructure. One IP can host many unrelated names." },
      { label: "IP → service", body: "Ports, protocols, versions, and TLS. A service is not a finding until it is understood." },
      { label: "URL → parameter", body: "Entry points for later testing. Record the method, authentication, and example value." },
      { label: "JavaScript → endpoint", body: "Client-side routes and API calls that HTML does not reveal." },
      { label: "Asset → evidence", body: "The request, response, screenshot, timestamp, and reason the asset matters." },
    ],
    tools: [
      {
        name: "jq",
        role: "Turns JSONL output from httpx, jsluice, and other tools into TSV tables and focused views.",
        href: "https://jqlang.github.io/jq/",
        command:
          "jq -r '[.host, .status_code, .title, (.tech // [] | join(\",\"))] | @tsv' \\\n  live.jsonl | sort -u > hosts.tsv",
        caveat: "JSON field names vary by tool version. Inspect one record before relying on a query.",
      },
      {
        name: "CSV / spreadsheet",
        role: "A practical analysis surface for sorting, filtering, prioritising, and sharing the inventory.",
        caveat: "Never store real secrets or unnecessary personal data in the map.",
      },
      {
        name: "Markdown notes",
        role: "The reasoning layer: scope decisions, hypotheses, open questions, and evidence links.",
        caveat: "A note without a timestamp or source is difficult to trust later.",
      },
    ],
    code: [
      {
        title: "A practical inventory layout",
        body: `target-example/
├── 00-scope/
├── 01-raw/
├── 02-normalized/
├── 03-urls/
├── 04-js/
├── 05-services/
├── 06-mapping/
│   ├── assets.csv
│   ├── endpoints.csv
│   ├── params.csv
│   ├── services.csv
│   ├── js.csv
│   └── interesting.md
└── 07-evidence/

# Asset → IP → service → URL → parameter
# Domain → subdomain → JavaScript → endpoint`,
        note: "The map is the source of truth for analysis. Raw files remain immutable evidence.",
      },
    ],
    output: "A linked asset inventory, endpoint table, parameter table, service table, and prioritised interesting list.",
    gate: "Another authorised tester can pick up the map, understand the scope decisions, and start testing without repeating collection.",
  },
  {
    id: "phase-12",
    index: "12",
    title: "Recon Results & Handoff",
    kicker: "End with a decision-ready package, not a folder of tool output.",
    stage: "Synthesise",
    summary:
      "Reconnaissance is complete when the next tester can act on it. The handoff package explains what was found, how it was found, what is in scope, what remains unknown, and which assets deserve attention first. It also records the limits of the work so nobody mistakes a snapshot for permanent truth.",
    objectives: [
      "Summarise the scope, methodology, dates, tools, and rate limits used.",
      "Deliver the asset, endpoint, parameter, service, and JavaScript inventories.",
      "Keep evidence named, timestamped, and connected to stable asset IDs.",
      "Separate confirmed facts from hypotheses and open questions.",
      "Write the first safe tests for the highest-priority assets.",
      "State clearly what was not tested, what was out of scope, and what needs program clarification.",
    ],
    signals: [
      { label: "Scope summary", body: "What is in, out, third party, and unknown, with the policy date and source." },
      { label: "Inventory", body: "The connected map of hosts, services, URLs, parameters, and JavaScript." },
      { label: "Evidence", body: "Screenshots, request/response snippets, timestamps, and the source of each asset." },
      { label: "Next actions", body: "Three to five safe tests with a hypothesis and a stop condition." },
    ],
    tools: [
      {
        name: "Versioned mapping files",
        role: "Date the inventory (for example assets-2026-12-04.csv) so a future run can compare changes.",
        caveat: "A map without a date becomes misleading very quickly.",
      },
      {
        name: "Evidence index",
        role: "A small note that links asset IDs to screenshots, requests, responses, and tool output.",
        caveat: "Do not store real secret values or personal data in the index.",
      },
      {
        name: "Open questions",
        role: "A short list for the program: ownership, test accounts, ambiguous scope, and prohibited techniques.",
        caveat: "An unanswered scope question is a reason to pause, not a reason to guess.",
      },
    ],
    code: [
      {
        title: "A handoff package",
        body: `target-example/
├── 00-scope/
│   ├── scope.md
│   └── open-questions.md
├── 06-mapping/
│   ├── assets-2026-12-04.csv
│   ├── endpoints.csv
│   ├── params.csv
│   ├── services.csv
│   └── interesting.md
├── 07-evidence/
│   └── A-001_app-login.png
└── README.md          # what was done, when, and what comes next`,
        note: "The README should let a teammate resume without reading every raw file first.",
      },
    ],
    note: {
      tone: "success",
      title: "A good handoff is honest about uncertainty",
      body: "It says what is confirmed, what is only a lead, what was not tested, and what needs permission. That honesty is what makes the work useful and safe.",
    },
    output: "A dated handoff package with scope, inventories, evidence, open questions, and a prioritised test plan.",
    gate: "Another tester can explain the target's surface, verify the evidence, and begin the next authorised phase without guessing.",
  },
];
