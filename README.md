<div align="center">

# 🛡️ VulnPedia

### Your One Stop Destination for Learning About Cyber Security

[![OWASP](https://img.shields.io/badge/OWASP-Top%2010-brightgreen?style=for-the-badge&logo=owasp&logoColor=white)](https://owasp.org/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)]()
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)]()

**A curated, visual knowledge base of OWASP Top 10 vulnerabilities — built for learners, testers, and defenders.**

[🌐 **Live Demo**](https://saroj-2121.github.io/cybersec-portal/) · [🐛 Report Bug](https://github.com/saroj-2121/cybersec-portal/issues) · [💡 Request Feature](https://github.com/saroj-2121/cybersec-portal/issues)

---

</div>

## 📸 Preview

| Landing Page | Vulnerability Grid | Drilldown Detail |
|:---:|:---:|:---:|
| ![Landing](https://img.shields.io/badge/🏠-Landing%20Page-0d1117?style=flat-square) | ![Grid](https://img.shields.io/badge/📋-10%20Card%20Grid-0d1117?style=flat-square) | ![Detail](https://img.shields.io/badge/🔍-Full%20Breakdown-0d1117?style=flat-square) |
| Hero + 4 category cards | Clickable vulnerability cards | Scenarios, prevention & CWEs |

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🌐 **Web App Top 10** | OWASP Top 10:2025 — 10 vulnerabilities with full drilldowns |
| 🔌 **API Security Top 10** | OWASP API Security:2023 — 10 API-specific risks end-to-end |
| 🤖 **LLM Top 10** | OWASP LLM Top 10:2025 — 10 LLM-specific risks with full drilldowns |
| 🚗 **Automotive Top 10** | OWASP Automotive Security (Curated) — 10 vehicle security risks with full drilldowns |
| 🌙 **Dark / Light Mode** | Toggle with localStorage persistence |
| 📱 **Responsive** | Works on desktop, tablet, and mobile |
| ⚡ **Zero Dependencies** | Pure HTML, CSS, and vanilla JS — no frameworks, no build step |

---

## 🗂️ Project Structure

```
cybersec-portal/
├── index.html              # Landing page — Welcome to VulnPedia
├── css/
│   └── style.css           # Global dark/light theme + all component styles
├── js/
│   └── main.js             # Theme toggle with localStorage
├── owasp-web/
│   ├── index.html          # Web Top 10 overview grid (10 cards)
│   ├── a01-broken-access-control.html
│   ├── a02-security-misconfiguration.html
│   ├── a03-software-supply-chain-failures.html
│   ├── a04-cryptographic-failures.html
│   ├── a05-injection.html
│   ├── a06-insecure-design.html
│   ├── a07-authentication-failures.html
│   ├── a08-software-data-integrity-failures.html
│   ├── a09-security-logging-alerting-failures.html
│   └── a10-mishandling-exceptional-conditions.html
├── owasp-api/
│   ├── index.html          # API Top 10 overview grid (10 cards)
│   ├── api1-broken-object-level-authorization.html
│   ├── api2-broken-authentication.html
│   ├── api3-broken-object-property-level-authorization.html
│   ├── api4-unrestricted-resource-consumption.html
│   ├── api5-broken-function-level-authorization.html
│   ├── api6-unrestricted-access-to-sensitive-business-flows.html
│   ├── api7-server-side-request-forgery.html
│   ├── api8-security-misconfiguration.html
│   ├── api9-improper-inventory-management.html
│   └── api10-unsafe-consumption-of-apis.html
├── owasp-llm/
│   ├── index.html          # LLM Top 10 overview grid (10 cards)
│   ├── llm01-prompt-injection.html
│   ├── llm02-sensitive-information-disclosure.html
│   ├── llm03-supply-chain.html
│   ├── llm04-data-and-model-poisoning.html
│   ├── llm05-improper-output-handling.html
│   ├── llm06-excessive-agency.html
│   ├── llm07-system-prompt-leakage.html
│   ├── llm08-vector-and-embedding-weaknesses.html
│   ├── llm09-misinformation.html
│   └── llm10-unbounded-consumption.html
└── owasp-automotive/
    ├── index.html          # Automotive Top 10 overview grid (10 cards)
    ├── auto01-trust-zone-separation.html
    ├── auto02-can-bus-authentication.html
    ├── auto03-vehicle-to-cloud-security.html
    ├── auto04-input-validation.html
    ├── auto05-secure-boot.html
    ├── auto06-ota-update-verification.html
    ├── auto07-command-authorization.html
    ├── auto08-diagnostic-interface-hardening.html
    ├── auto09-key-and-data-protection.html
    └── auto10-security-testing-and-lifecycle.html
```

---

## 🔎 What Each Drilldown Page Covers

Every vulnerability page follows a consistent structure:

> **1. Summary** — What the vulnerability is and why it matters
>
> **2. Risk Ratings** — Exploitability, Prevalence, Detectability, Technical Impact
>
> **3. Attack Scenarios** — 2–3 real-world attack examples with code snippets
>
> **4. Prevention Checklist** — Actionable mitigation steps
>
> **5. CWE Mappings** — Linked Common Weakness Enumeration references

---

## 🚀 Getting Started

No build tools needed. Just clone and open.

```bash
# Clone the repo
git clone https://github.com/saroj-2121/cybersec-portal.git

# Open in browser
open cybersec-portal/index.html
```

Or deploy to **GitHub Pages** for free:

> **Settings** → **Pages** → Source: `main` branch / `/ (root)` → **Save**
>
> Your site will be live at `https://saroj-2121.github.io/cybersec-portal/`

---

## 📚 Data Sources

All vulnerability data is sourced from official OWASP publications:

| Section | Source | Edition |
|---------|--------|---------|
| Web App Top 10 | [OWASP Top 10](https://top10.owasp.org/2025/) | 2025 |
| API Security Top 10 | [OWASP API Security](https://api-security.owasp.org/editions/2023/en/0x00-header/) | 2023 |
| LLM Top 10 | [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) | 2025 |
| Automotive Top 10 | [OWASP Automotive Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Automotive_Security_Cheat_Sheet.html) | Curated |

---

## 🛣️ Roadmap

- [x] Landing page with category cards
- [x] OWASP Web Application Top 10 (2025) — 10 drilldown pages
- [x] OWASP API Security Top 10 (2023) — 10 drilldown pages
- [x] Dark / Light theme toggle
- [x] OWASP LLM Top 10 (2025) — 10 drilldown pages
- [x] OWASP Automotive Top 10 (Curated) — 10 drilldown pages
- [ ] Search functionality
- [ ] GitHub Pages deployment

---

## 🤝 Contributing

Contributions are welcome! If you'd like to add a new OWASP category, fix content, or improve the design:

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/llm-top-10`)
3. Commit your changes (`git commit -m 'Add LLM Top 10 section'`)
4. Push to the branch (`git push origin feature/llm-top-10`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License.

---

<div align="center">

**Built with 💚 by [Saroj Dalwani](https://github.com/saroj-2121)**

If this helped you learn or prep for interviews, give it a ⭐

</div>
