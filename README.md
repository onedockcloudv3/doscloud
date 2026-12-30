# DOSCloud

**Digital Origin Studios**  
*Software. Scripts. Digital Solutions.*

DOSCloud is the commercial website and product platform for Digital Origin Studios (DOS). It will present and sell digital products including scripts, website solutions, software and applications.

## Product portfolio

- **LicenseShield** — software licensing product.
- **PulseDeck** — DJ software. Its existing OneDock entitlement integration remains authoritative for OneDock-linked Premium access unless deliberately changed.
- **Sinfinity** — independent DOS product.
- **Demo Builder** — software for creating and presenting product demonstrations.

OneDock and Bazunk remain independent businesses and are not part of this deployment or migration.

## Architecture direction

- Source control: GitHub.
- Hosting target: Google Cloud.
- Domain registrar: Spaceship.
- DNS/CDN/security: Cloudflare Free.
- Existing Neon databases are to be assessed and retained where appropriate.
- Container-first deployment; keep product services independently deployable.
- No production secrets committed to this repository.

## Initial repository layout

```
frontend/          DOSCloud public website and store
backend/           API and application services
public/            Static assets, logos and product imagery
docs/              Architecture, deployment and operations
infrastructure/    Docker, reverse proxy and cloud configuration
.github/workflows/ CI and deployment workflows
```

## Current status

Repository foundation created. Hosting, domain purchase, DNS, application implementation and production deployment are not yet complete.

## Deployment principles

1. Build and verify locally/through CI before production.
2. Use Secret Manager or the hosting platform's secret store for credentials.
3. Keep production and staging environments separate.
4. Back up databases and uploaded assets before migration or destructive changes.
5. Do not change OneDock or Bazunk production infrastructure as part of DOSCloud setup.
