# Inspire International Employment (Inspire-2026)

[![DOFE License](https://img.shields.io/badge/DOFE_License-%231363%2F074--075-emerald?style=flat-square)](https://dofe.gov.np)
[![NAFEA Member](https://img.shields.io/badge/NAFEA-Member-blue?style=flat-square)](https://nafea.org.np)
[![ISO 9001:2015](https://img.shields.io/badge/ISO-9001%3A2015_Certified-purple?style=flat-square)](#accreditations)
[![Next.js](https://img.shields.io/badge/Next.js-15_App_Router-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict_Mode-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

The official web platform and applicant portal for **Inspire International Employment Pvt. Ltd.** — Nepal's premier ethical manpower recruitment agency licensed under the Department of Foreign Employment (DOFE License #1363/074/075), Ministry of Labour, Employment and Social Security, Government of Nepal.

---

## 🌟 Highlights & Architecture

- **Interactive Vacancy Discovery**: Live filtering by destination corridor (Japan, UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, Malaysia, Brunei, Poland), industry sector, and urgent demand status.
- **Client-Side Application Modal**: Validated multi-step candidate application flow with passport validation, sector selection, and CV upload size/mime-type safeguards.
- **Dedicated Japan SSW & TITP Cell**: Full bilingual (English / 日本語) recruitment portal detailing JFT-Basic / JLPT N4 language curriculum, technical training, pre-departure culture orientation, and post-arrival Tokyo/Osaka living support.
- **3D Interactive Corridor Globe**: High-performance Canvas/Three.js visualization depicting deployment corridors from Kathmandu HQ to partner hubs worldwide.
- **Regulatory Transparency**: Verified DOFE pre-approval Lot numbers, Free-Visa Free-Ticket standards, and Foreign Employment Welfare Fund insurance disclosures.
- **SEO & Structured Data**: Comprehensive Schema.org `EmploymentAgency`, `JobPosting`, `FAQPage`, and OpenGraph metadata tuned for international employment discovery.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) (App Router, Server & Client Components) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (Strict type safety) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) with custom design system |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) & CSS keyframes |
| **Visualizations** | Three.js interactive 3D globe visualization |
| **Deployment** | Node.js Standalone server with cPanel / LiteSpeed compatibility |

---

## 📂 Project Structure

```text
Inspire-2026/
├── app/
│   ├── about/             # Agency history, ISO certifications, leadership
│   ├── contact/           # Office transit directions, map, WhatsApp intake
│   ├── japan/             # Bilingual SSW & TITP specialized recruitment cell
│   ├── jobs/              # International verified openings & application trigger
│   ├── legal-documents/   # Privacy policy, FEIMS biometric compliance, terms
│   ├── services/          # Employer SLA guarantees, candidate curriculum
│   ├── globals.css        # Core typography, dark mode tokens, scrollbar styling
│   ├── page.tsx           # Main landing experience with corridor showcase
│   └── seo.config.ts      # Schema.org structured data and metadata
├── components/
│   ├── InspireHeroArtwork.tsx  # Interactive destination illustration
│   ├── JobApplicationModal.tsx # Candidate CV intake modal & validation
│   ├── MarketingNavbar.tsx     # Responsive navigation with applicant helpline
│   ├── MarketingFooter.tsx     # Footer with DOFE and NAFEA verified links
│   ├── ProcessFlow.tsx         # 6-step deployment timeline and velocity
│   └── SectorsWeServe.tsx      # Sector salary benchmarks and corridor tags
├── data/
│   └── jobs.json          # Verified overseas demands and approved quotas
├── public/
│   └── images/            # Optimized country flags, partner logos, artwork
└── DEPLOYMENT.md          # cPanel / Cloud Babaal deployment instructions
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v20.x or later
- [npm](https://www.npmjs.com/) v10.x or later

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/bigyancodes/Inspire-2026.git
   cd Inspire-2026
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Typecheck & Build

```bash
# Validate TypeScript
node ./node_modules/typescript/bin/tsc --noEmit

# Production build
npm run build
```

---

## 🏛️ Accreditations & Licensing

- **Government License**: Department of Foreign Employment (DOFE) License No. `1363/074/075`
- **Federation Membership**: Nepal Association of Foreign Employment Agencies (NAFEA)
- **Quality Assurance**: ISO 9001:2015 Certified Recruitment Operations
- **Headquarters**: Battisputali, Ward No. 9, Kathmandu, Bagmati Province, Nepal

---

## 📄 License

Copyright © 2026 Inspire International Employment Pvt. Ltd. All rights reserved.
