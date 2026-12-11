import type { CourseModuleData } from '../../types/academy';
import { CYBER_MOD_1_SET_A, CYBER_MOD_1_SET_B } from './module1Questions';
import { CYBER_MOD_2_SET_A, CYBER_MOD_2_SET_B } from './module2Questions';
import { CYBER_MOD_3_SET_A, CYBER_MOD_3_SET_B } from './module3Questions';
import { CYBER_MOD_4_SET_A, CYBER_MOD_4_SET_B } from './module4Questions';

export const COURSE_07_INFO = {
  code: 'Best Seller · Cybersecurity',
  title: 'Cybersecurity Fundamentals (Security-101 · CC0 Open Source)',
  subtitle:
    'Vendor-agnostic CC0 1.0 Public Domain curriculum adapted from microsoft/Security-101 (chosen over freeCodeCamp’s Node/Python InfoSec track under copyright)—covering CIA Triad, IAM, Network Security, SecOps, AppSec, Infrastructure, Data & AI Security with an interactive Defense Lab and 400 exam questions.',
  totalModules: 4,
  questionsPerSet: 50,
  setsPerModule: 2,
  totalQuestions: 400,
};

export const COURSE_07_MODULES: CourseModuleData[] = [
  {
    id: 'course07-mod-1',
    romanNumeral: 'I',
    moduleNumber: 1,
    pageRef: 1,
    title: 'Core Security Concepts, Zero Trust & Identity Access (IAM)',
    subtitle:
      'CIA Triad, Risk & Threats, Defense in Depth, Zero Trust, Shared Responsibility, AuthN vs AuthZ, MFA, Least Privilege & RBAC/ABAC.',
    learningObjectives: [
      'Apply the Confidentiality, Integrity, and Availability (CIA) Triad alongside Authentication, Authorization, and Non-Repudiation.',
      'Calculate security risk conceptually across Threats, Vulnerabilities, and Likelihood × Impact while choosing defense controls.',
      'Implement the 3 principles of Zero Trust (Verify Explicitly, Least Privilege, Assume Breach) across cloud and office teams.',
      'Configure resilient Identity & Access Management (IAM) using phishing-resistant MFA, SSO, RBAC, and secrets hygiene.',
    ],
    sections: [
      {
        code: '1.1',
        title: 'Why CC0 1.0 microsoft/Security-101 & Core CIA Triad Foundations',
        body: [
          'After checking freeCodeCamp’s open-source repository (whose `/curriculum` lessons are Copyright © freeCodeCamp.org and center narrowly on Helmet.js Express middleware and Python pen-testing), Intech Digital Academy selected **microsoft/Security-101**—published explicitly under the **CC0 1.0 Universal Public Domain Dedication**—so every learner gets a complete, vendor-neutral security foundation.',
          'Every defense maps back to the **CIA Triad**: **Confidentiality** (only authorized people read data), **Integrity** (data is accurate and untampered), and **Availability** (authorized users can reliably access systems when needed).',
        ],
        bullets: [
          'Risk Equation: Threat (who/what attacks) × Vulnerability (the weakness) × Impact (business cost).',
          'Defense in Depth: Layer MFA, firewalls, validation, EDR, and immutable backups so no single breach collapses the system.',
          'Social Engineering: Over 80% of modern incidents start with phishing, pretexting, or urgency tricks—always verify via independent callbacks.',
        ],
      },
      {
        code: '1.2',
        title: 'Zero Trust Architecture & Cloud Shared Responsibility',
        body: [
          'Old "castle-and-moat" perimeters trusted anything inside the office Wi-Fi. Modern **Zero Trust** eliminates implicit trust everywhere through three rules: **1) Verify Explicitly**, **2) Use Least Privilege Access**, and **3) Assume Breach** (segment blast radius and verify end-to-end encryption).',
          'In Cloud **Shared Responsibility**, the customer ALWAYS owns data classification, IAM permissions, device hygiene, and application security rules—regardless of whether workloads run on IaaS, PaaS, or SaaS.',
        ],
      },
      {
        code: '1.3',
        title: 'Identity & Access Management (IAM): Authentication vs Authorization',
        body: [
          '**Authentication (AuthN)** proves *who you are* (password + MFA / Passkey), while **Authorization (AuthZ)** enforces *what you are allowed to read or edit* (Student vs Admin permissions). Never rely on authentication alone!',
          'Enforce phishing-resistant MFA (FIDO2 Passkeys / Authenticator apps over SMS), separate daily accounts from Admin accounts, and grant **Just-in-Time (JIT)** permissions via RBAC/ABAC.',
        ],
        table: {
          headers: ['Identity Control', 'Threat Mitigated', 'Real Practice Standard'],
          rows: [
            ['Phishing-Resistant MFA (Passkey/TOTP)', 'Credential stuffing & stolen passwords', 'Enable MFA on every admin, email, banking, and GitHub account'],
            ['Principle of Least Privilege', 'Compromised account lateral blast radius', 'Students access only own records; admins elevate explicitly'],
            ['Password Manager + 14+ Chars', 'Password reuse across breached sites', 'Unique long passphrases everywhere—never recycle passwords'],
            ['SSO + Short-Lived Tokens', 'Orphaned accounts after offboarding', 'Disable one central identity to revoke every app instantly'],
          ],
        },
      },
    ],
    setA: CYBER_MOD_1_SET_A,
    setB: CYBER_MOD_1_SET_B,
  },
  {
    id: 'course07-mod-2',
    romanNumeral: 'II',
    moduleNumber: 2,
    pageRef: 2,
    title: 'Network Defense & Security Operations (SecOps / IR)',
    subtitle:
      'DNS, IPv4/IPv6, TCP/UDP ports, TLS 1.3, Firewalls, WAF, DDoS, VPN vs Zero Trust, SIEM/SOAR/XDR & Incident Response Lifecycle.',
    learningObjectives: [
      'Inspect core network protocols (DNS, DHCP, TCP/UDP, HTTPS/443, SSH/22, RDP/3389) and identify risky open ports.',
      'Differentiate Packet-Filtering Firewalls, Web Application Firewalls (WAF), IDS/IPS, VPNs, and DDoS mitigation.',
      'Run Security Operations workflows across SIEM log correlation, SOAR automation, and XDR cross-domain telemetry.',
      'Execute the Incident Response (IR) Lifecycle: Preparation -> Detection & Analysis -> Containment, Eradication & Recovery -> Post-Incident Lessons.',
    ],
    sections: [
      {
        code: '2.1',
        title: 'How Networks Move Packets & Secure Ports (DNS, TCP, TLS)',
        body: [
          'Every web call resolves domains via **DNS**, routes across IP addresses, opens reliable ordered **TCP** sessions (3-way `SYN -> SYN-ACK -> ACK` handshake) or fast stateless **UDP** datagrams, and protects data in transit with **TLS 1.3** encryption.',
          'Knowing well-known service ports lets defenders audit exposed attack surfaces immediately: Web (`80 HTTP / 443 HTTPS`), DNS (`53`), SSH (`22`), SMB (`445`), and RDP (`3389`). Never leave `22`, `3389`, `445`, or raw SQL ports open to `0.0.0.0/0`!',
        ],
        table: {
          headers: ['Port / Protocol', 'Service', 'Defense Best Practice'],
          rows: [
            ['443 / TCP', 'HTTPS (TLS)', 'Enforce HSTS + TLS 1.2/1.3; avoid plaintext Port 80'],
            ['22 / TCP', 'SSH Remote Shell', 'Disable password auth; restrict via Bastion/VPN & SSH keys'],
            ['3389 / TCP', 'Windows RDP', 'Never expose directly to public internet; gate behind VPN + MFA'],
            ['445 / TCP', 'SMB File Share', 'Block across perimeter/VLANs to stop ransomware & worms'],
          ],
        },
      },
      {
        code: '2.2',
        title: 'Firewalls, WAF, DNS Security & Network Segmentation',
        body: [
          'Network **Firewalls** enforce Layer 3/4 IP-and-port rules, while a **Web Application Firewall (WAF)** inspects Layer 7 HTTPS requests to block SQL injection, XSS, and automated bot floods before traffic reaches your app server.',
          '**Micro-segmentation** splits corporate Wi-Fi, guest networks, web servers, and private databases onto separate VLANs/subnets so compromising one laptop cannot directly reach payroll or admin servers.',
        ],
      },
      {
        code: '2.3',
        title: 'Security Operations (SOC), SIEM, XDR & Incident Response',
        body: [
          'A **SIEM** centralizes logs from auth providers, firewalls, servers, and endpoints to correlate multi-stage attacks (like failed logins from overseas + odd PowerShell spawn), while **XDR** links endpoint, identity, email, and cloud signals automatically.',
          'When a breach triggers, follow the disciplined **NIST Incident Response Lifecycle**: **1) Preparation** (playbooks + backups), **2) Detection & Analysis** (verify scope/IoCs—don’t panic-reboot RAM away!), **3) Containment, Eradication & Recovery** (isolate host, rotate keys, patch root cause, restore cleanly), and **4) Post-Incident Lessons Learned**.',
        ],
      },
    ],
    setA: CYBER_MOD_2_SET_A,
    setB: CYBER_MOD_2_SET_B,
  },
  {
    id: 'course07-mod-3',
    romanNumeral: 'III',
    moduleNumber: 3,
    pageRef: 3,
    title: 'Application Security (AppSec) & Infrastructure Defense',
    subtitle:
      'Shift-Left SDLC, STRIDE Threat Modeling, OWASP Top 10 (IDOR, SQLi, XSS, CSRF, SSRF), SAST/DAST/SCA, OS/Container Hardening & Cloud Posture.',
    learningObjectives: [
      'Apply STRIDE Threat Modeling across Data Flow Diagrams and trust boundaries before writing production code.',
      'Spot and remediate OWASP Top 10 flaws including Broken Access Control (IDOR), SQL Injection, XSS, CSRF, SSRF, and Exposed Secrets.',
      'Automate CI/CD security checks using SAST, DAST, SCA dependency auditing, secret scanning, and SBOMs.',
      'Harden OS endpoints (EDR, CIS patching, full-disk encryption), non-root minimal Containers, IaC templates, and immutable backups.',
    ],
    sections: [
      {
        code: '3.1',
        title: 'Shift-Left AppSec & STRIDE Threat Modeling',
        body: [
          'Fixing a security bug during architecture design costs a fraction of emergency incident patching in production. **STRIDE** reviews every trust boundary across six lenses: **Spoofing**, **Tampering**, **Repudiation**, **Information Disclosure**, **Denial of Service**, and **Elevation of Privilege**.',
          'Never enforce authorization, payment checks, or secrets solely inside browser JavaScript—every client check can be bypassed directly via `curl` unless enforced cleanly on the server or database security rules.',
        ],
      },
      {
        code: '3.2',
        title: 'OWASP Top 10 Defenses & Secrets Hygiene',
        body: [
          'Prevent **Broken Access Control (IDOR)** with explicit ownership/role checks on every route; defeat **SQL Injection** using parameterized prepared statements; stop **XSS** via safe JSX/text encoding + strict CSP headers; guard cookies with `HttpOnly`, `Secure`, and `SameSite` against **CSRF**; and restrict outbound fetches against **SSRF**.',
          'If a secret API key is ever pushed to Git, **revoke and rotate it immediately**—simply deleting it in a second commit leaves the exposed credential forever inside Git commit history.',
        ],
        table: {
          headers: ['Vulnerability', 'Root Cause', 'Primary Fix'],
          rows: [
            ['Broken Access Control / IDOR', 'Missing server ownership/role verification', 'Verify `caller.uid === ownerUid || isAdmin` server-side'],
            ['SQL / NoSQL Injection', 'Concatenating raw input into queries', 'Parameterized queries + strict scalar type validation'],
            ['XSS (Cross-Site Scripting)', 'Rendering unescaped user markup (`innerHTML`)', 'Contextual escaping / JSX text + Content-Security-Policy'],
            ['Exposed Secrets', 'Committing `.env` or keys in `VITE_` JS', 'Server-side secret managers + push protection + immediate rotation'],
          ],
        },
      },
      {
        code: '3.3',
        title: 'Infrastructure Hardening, Containers & Cloud Security (CSPM/IaC)',
        body: [
          'Endpoints need timely OS/firmware patching, **EDR** behavioral monitoring, host firewalls, and full-disk encryption (BitLocker/FileVault). Servers and **Docker/Kubernetes containers** must run minimal base images as **non-root users** without baked-in `.env` secrets.',
          'Scan Terraform/IaC templates inside CI pull requests to catch public buckets or `0.0.0.0/0` ports *before* deployment, and protect recovery readiness with **immutable offline backups** plus practiced DR restore drills.',
        ],
      },
    ],
    setA: CYBER_MOD_3_SET_A,
    setB: CYBER_MOD_3_SET_B,
  },
  {
    id: 'course07-mod-4',
    romanNumeral: 'IV',
    moduleNumber: 4,
    pageRef: 4,
    title: 'Data Protection, Privacy & AI Security Fundamentals',
    subtitle:
      'Data States, AES-256 vs Hashing (Argon2id), KMS, DLP, Tokenization, NDPA/GDPR Privacy, 3-2-1-1-0 Backups & Securing LLMs/AI Agents.',
    learningObjectives: [
      'Protect Data at Rest (AES-256-GCM + KMS), Data in Transit (TLS 1.3 + PFS), and Data in Use while distinguishing encryption from one-way salted password hashing.',
      'Apply Data Classification, Data Loss Prevention (DLP), Tokenization/Masking, Log Redaction, and NDPA/GDPR Data Minimization.',
      'Engineer resilient recovery plans with the 3-2-1-1-0 Backup Rule and clear RPO / RTO targets.',
      'Defend modern AI & LLM apps against Prompt Injection, Indirect Injection, Sensitive Data Disclosure in RAG, Slopsquatting, Excessive Agency & Shadow AI.',
    ],
    sections: [
      {
        code: '4.1',
        title: 'Cryptography Essentials, Data States & Privacy Governance',
        body: [
          'Encrypt sensitive **Data at Rest** (`AES-256-GCM`) with KMS key separation, protect **Data in Transit** with `TLS 1.3` (Perfect Forward Secrecy), and store **Passwords** strictly via slow salted **Argon2id/bcrypt** hashes—never Base64 or plain MD5/SHA-1.',
          'Follow **Data Minimization** under privacy laws like **NDPA** and **GDPR**: collect only essential PII, scrub tokens/PII out of server logs, enforce DLP sharing blocks, and back up critical data via **3-2-1-1-0** (3 copies, 2 media, 1 offsite, 1 immutable/offline, 0 errors).',
        ],
      },
      {
        code: '4.2',
        title: 'AI Security Fundamentals & OWASP Top 10 for LLMs',
        body: [
          'Generative AI blends instructions and untrusted text into a single token stream—creating **Direct & Indirect Prompt Injection** risks where malicious text hidden in emails, web pages, or PDFs can hijack AI assistants.',
          'Never store secrets inside system prompts, enforce per-user document ACLs inside RAG vector stores, verify AI-suggested packages to defeat **Slopsquatting**, bound API spend against **Denial of Wallet**, and require **Human-in-the-Loop** approval before agents execute destructive writes.',
        ],
        table: {
          headers: ['AI Threat', 'How It Happens', 'Practical Defense'],
          rows: [
            ['Indirect Prompt Injection', 'Hidden instructions inside docs/emails hijack agent tools', 'Deterministic server tool rules + explicit human confirmation'],
            ['RAG Data Leakage', 'Vector search skips caller permissions and returns HR/admin chunks', 'Filter vector queries strictly by signed-in user ACL before prompting'],
            ['Excessive Agency', 'Agent granted unrestricted delete/write/email permissions', 'Apply Least Privilege read-only scopes + strict JSON output schemas'],
            ['Shadow AI & Hallucinations', 'Staff pasting PII into public chatbots; shipping fake suggested libs', 'Provide enterprise zero-retention AI + DLP + verify packages/code manually'],
          ],
        },
      },
      {
        code: '4.3',
        title: 'Launch the Interactive Cyber Defense Lab!',
        body: [
          'Click **"Interactive Cyber Defense Lab"** at the top of this workspace to triage 6 realistic Security-101 defense missions—Phishing Analysis, CIA Triad Classification, Zero Trust & IAM Policy Checks, Exposed Firewall Port Audits, OWASP AppSec Code Repairs, and AI Prompt Injection / DLP Guardrails—for instant feedback and XP.',
        ],
      },
    ],
    setA: CYBER_MOD_4_SET_A,
    setB: CYBER_MOD_4_SET_B,
  },
];
