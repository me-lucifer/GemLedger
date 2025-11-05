````markdown
# GemLedger — Inventory & Learning Platform for Gemology Labs

A web-based, role-aware application for managing gemstones and lab tools in a teaching environment. GemLedger centralizes item records, tracks location and custody with check-out/in workflows, and offers a safe student portal to explore the catalog.

> **Status:** Clickable prototype (no backend). Data is mocked in the browser; scanning and price-fetch are simulated for demo purposes.

---

## Table of Contents
- [Why GemLedger](#why-gemledger)
- [Roles & Access](#roles--access)
- [Modules](#modules)
- [Data Model Overview](#data-model-overview)
- [UX Flows (Demo Script)](#ux-flows-demo-script)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Seeding & Reset](#seeding--reset)
- [Configuration](#configuration)
- [Testing Checklist](#testing-checklist)
- [Deployment](#deployment)
- [Security Notes](#security-notes)
- [Roadmap](#roadmap)
- [License](#license)
- [References](#references)

---

## Why GemLedger
- **Single source of truth:** Each stone/tool has a standards-aligned record (species/variety, treatments, origin, measurements, RI, SG, fluorescence), plus photos and certificates.
- **Operational clarity:** Check-out/in and movement history give a real-time answer to “what is this, where is it, who has it, and why”.
- **Class-ready workflows:** Build class kits, approve student requests, generate pick-lists and printable labels (QR).
- **Student-friendly:** Read-only portal mirrors how gemology is taught—using the same properties students learn to identify.
- **Future-proofing:** Uses web-friendly QR labels; scanning can be upgraded later; optional RFID and price-snapshot automations are on the roadmap.

---

## Roles & Access
Role-based access control (RBAC) is used to gate features by responsibility. Roles:

- **Admin** — users/permissions, master data (species/treatments), location hierarchy, labels, audit.
- **Inventory Manager** — item catalog (gems/tools), check-out/in, kits, reports.
- **Trainer/Faculty** — sessions, approvals, instructor notes, curated learning sets.
- **Student** — read-only catalog, request items linked to sessions, track status.
- **Lab Technician** — tools & calibration, maintenance tickets.
- **Auditor/Management** — read-only dashboards, reports, audit logs.

> In the prototype, “login” is simulated with a role selector; switching roles changes the visible navigation and permissions.

---

## Modules
**Admin**
- Users & Roles (RBAC), Master Data (species/variety, treatments, cut, color/clarity scales, tags)
- Locations (Building → Room → Cabinet → Drawer/Tray → Slot), item counts
- Labels & IDs (printable QR with human-readable codes)
- Audit Logs, Reports, basic Settings (branding, locale)

**Inventory Manager**
- Catalog → *Gems* (full gem dossier) and *Tools* (serials, condition, calibration due)
- Check-Out/In (bulk or single, due dates, condition notes, exceptions)
- Kits (assemble class sets; bulk issue/return)
- Reports (Inventory Snapshot, Movements, Overdue, Calibration Due)

**Trainer / Faculty**
- Sessions (course/date/notes), Approvals (approve/decline requests with notes)
- Catalog (instructor view, instructional notes), Learning Collections
- Pick-Lists (location-grouped pull sheets)

**Student**
- Catalog (read-only detail with photos/certificates and teaching properties)
- My Requests (Pending → Approved/Rejected → Ready → PickedUp → Returned)

**Lab Technician**
- Tools & Calibration (upcoming-due list, logs, attachments)
- Maintenance Tickets (open/assign/close), Tool Movements

**Auditor / Management**
- Dashboards & Reports (read-only), Audit Logs export

**Utilities**
- Scan Demo (type or paste a code to jump to an item; camera button is a non-functional placeholder in the prototype)
- Price Snapshots (Beta) on Gem detail (date, source, low–high, notes; manual entry in prototype)

---

## Data Model Overview
> Minimal slice for the prototype; a production build would live in a relational DB with audit trails.

- **User**: id, name, email, roles[]
- **Role/Permission**: role id, permissions[]
- **GemItem**: id, internalCode, species, variety, color, carat, cut, clarity, treatments, origin, dimensions, RI, SG, fluorescence, opticClass, photos[], certificates[], tags[], currentLocationId, status (Available/CheckedOut/Reserved/Damaged), priceSnapshots[]
- **ToolItem**: id, name, type, serial, condition, calibrationDue, manuals[], photos[], currentLocationId, status
- **Location**: id, name, code, type (Building/Room/Cabinet/Drawer/Tray/Slot), parentId
- **Movement**: id, itemId, itemType, action (CheckOut/CheckIn/Reserve/Damage/Loss), byUser, role, purpose, courseSessionId, dueDate, timestamp, notes
- **Kit**: id, name, purpose, courseSessionId, itemIds[], status
- **CourseSession**: id, courseName, sessionCode, date, trainerUser, notes
- **Request**: id, requesterUser, role, itemId, status, neededOn, notes
- **Attachment**: id, itemId, type (certificate/manual/photo), url, meta

---

## UX Flows (Demo Script)
1. **Admin**: Create users/roles → define master data → build locations → generate labels.
2. **Inventory Manager**: Add stones/tools → attach photos/certificates → filter/search catalog.
3. **Trainer**: Create a session → build a kit (or pick individual items) → students request.
4. **Trainer**: Approve requests; optionally link kit; notes for lab pickup.
5. **Inventory Manager**: Bulk **Check-Out** (session, due date) → items change to *CheckedOut*.
6. **During class**: Use **Scan Demo** to jump to an item by code; view dossier.
7. **Inventory Manager**: **Check-In** returns (condition notes; mark damaged/lost if needed).
8. **Auditor**: Open **Reports** (movements, overdue, calibration due) and **Audit Logs**.

---

## Getting Started
This repository contains a **static, frontend-only** prototype.

### Option A — Open as a static site
- Open `index.html` directly in a modern browser **or**
- Serve locally (recommended for routing) using any static server:
  - `npx serve .`  
  - or `python -m http.server 8080` and visit `http://localhost:8080`

### Option B — Node-based dev server
If the export includes a dev script:
```bash
npm install
npm run dev   # or: npm run start / npm run preview
````

> The prototype stores mock data in memory (and may optionally cache to `localStorage`). There is no backend, database, or authentication.

---

## Project Structure

```
/assets/            # icons, styles, fonts
/components/        # reusable UI components (tables, cards, drawers, modals)
/data/              # seed data (JSON) if exported; otherwise seeded inline
/lib/               # utilities (mock store, RBAC helpers, formatters)
/pages/             # top-level routes (Dashboard, Catalog, Sessions, etc.)
/styles/            # global styles/tokens
index.html
```

> If generated as a single-page bundle, components may live under `/src/` with a router; adjust paths accordingly.

---

## Seeding & Reset

* On first load, the app seeds examples: ~12 gemstones, 6 tools, 8 locations, a few sessions/requests/movements.
* To reset demo data, use **Admin → Settings → Reset demo** (if present), or clear the browser’s **localStorage** for this origin.

---

## Configuration

* **Language/Locale:** English (extensible).
* **Time zone:** Follows browser.
* **No environment variables** are required for the prototype.

> Back-end, persistence, and SSO are intentionally out of scope for this clickable MVP.

---

## Testing Checklist

* **Catalog:** filter by species, color, 1–3 ct; open detail drawer; view photos/certificates.
* **Kits:** create “Week 3—Optics”; add items; bulk check-out; verify status changes.
* **Requests & Approvals:** submit as Student → approve as Trainer → confirm visibility.
* **Check-Out/In:** issue and return with notes; confirm Movement timeline on item.
* **Labels:** generate sample QR labels; open **Scan Demo** and type a code to navigate.
* **Reports:** check Inventory Snapshot, Movement Log, Overdue, Calibration Due.

---

## Deployment

Because it’s static:

* **Vercel / Netlify / GitHub Pages**: deploy the built/static files as-is.
* Ensure single-page routing is configured (fallback to `index.html`).

---

## Security Notes

* Prototype uses **mock auth**; do not host with sensitive data.
* RBAC behaviors are simulated in the client; enforcement is not secure without a backend.
* Any “scan” or “price” features are demos; they do not call external services.

---

## Roadmap

* **Backend & Persistence:** API + relational DB, server-side RBAC, tamper-evident audit.
* **Live Scanning:** use the **Barcode Detection API** where supported, with a polyfill fallback.
* **Price Snapshots Automation:** scheduled fetchers from approved public sources; store dated ranges with provenance.
* **RFID Tray Sweeps:** optional RAIN RFID for rapid counts and tray-level visibility.
* **SSO & LMS Links:** Google/Microsoft SSO; roster sync with LMS.
* **Multilingual UI:** EN/FR first; resource-based translations.

---

## License

MIT — see `LICENSE`.

---

## References

* Role-Based Access Control (RBAC) — NIST overview and standard.
  [https://csrc.nist.gov/projects/role-based-access-control](https://csrc.nist.gov/projects/role-based-access-control)
* CIBJO “Blue Books” — gem nomenclature/standards used to structure gemstone records.
  [https://cibjo.org/the-blue-books/](https://cibjo.org/the-blue-books/)
* GS1 Digital Link — web-friendly QR/2D codes for labels and future integrations.
  [https://www.gs1.org/standards/gs1-digital-link](https://www.gs1.org/standards/gs1-digital-link)
* Barcode Detection API — MDN docs & support notes for future scanning.
  [https://developer.mozilla.org/en-US/docs/Web/API/BarcodeDetector](https://developer.mozilla.org/en-US/docs/Web/API/BarcodeDetector)
* RFID in jewelry inventory — industry case studies/overviews (roadmap context).
  Example: [https://etisoft.eu/etiside/rfid-jewelry-labels-how-rfid-technology-helped-reduce-inventory-time-in-a-jewelry-store/](https://etisoft.eu/etiside/rfid-jewelry-labels-how-rfid-technology-helped-reduce-inventory-time-in-a-jewelry-store/)

```

Sources used for standards and technology alignment: :contentReference[oaicite:0]{index=0}
::contentReference[oaicite:1]{index=1}
```
