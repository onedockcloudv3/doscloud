# Deployment Plan

## Phase 0 — Foundation

- [x] Create GitHub repository.
- [x] Add project documentation and safe environment template.
- [ ] Confirm final domain and complete registration through Spaceship.
- [ ] Confirm Google Cloud project, billing account, trial expiry and remaining credits.
- [ ] Inspect existing Capsaver VM and snapshot; retain it until replacement is validated.

## Phase 1 — Hosting design

- [ ] Decide between Compute Engine + Docker and Cloud Run based on workload and cost.
- [ ] Estimate continuous compute, disk, static IP, egress, backups and logging costs.
- [ ] Choose a supported Google Cloud region close to target customers.
- [ ] Configure service accounts, firewall rules, Secret Manager and monitoring.
- [ ] Keep existing Neon databases until an explicit database review is complete.

## Phase 2 — Domain and DNS

- [ ] Register the selected DOSCloud domain at Spaceship.
- [ ] Decide whether DNS remains at Spaceship or is delegated to Cloudflare.
- [ ] Configure DNS after the production endpoint exists.
- [ ] Verify HTTPS, redirects and DNS propagation.

## Phase 3 — Application

- [ ] Implement DOSCloud public website and product catalogue.
- [ ] Add product detail pages for LicenseShield, PulseDeck, Sinfinity and Demo Builder.
- [ ] Add Store and Stripe checkout only after pricing, tax, refunds and webhook handling are specified.
- [ ] Add customer accounts, purchase history and support.
- [ ] Add secure delivery and licensing integrations.

## Phase 4 — Release

- [ ] Deploy staging.
- [ ] Test checkout, webhook idempotency, downloads, access control and email.
- [ ] Verify backups and restore procedures.
- [ ] Deploy production.
- [ ] Monitor errors, latency, uptime and cloud spend.

## Explicit exclusions

This project does not move or alter OneDock or Bazunk. PulseDeck's existing OneDock entitlement integration must be preserved.
