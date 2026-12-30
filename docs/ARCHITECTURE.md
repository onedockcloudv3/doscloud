# DOSCloud Architecture

## Purpose

DOSCloud is the Digital Origin Studios public company website, product catalogue and digital-product sales platform.

## Product boundaries

DOSCloud is the shared commercial front door for DOS products. Each product may retain its own application runtime and deployment lifecycle.

- LicenseShield: independent product and potential licensing service.
- PulseDeck: independent DJ product; preserve its current OneDock sign-in and entitlement flow.
- Sinfinity: independent product.
- Demo Builder: independent product.

OneDock and Bazunk are explicitly out of scope for this infrastructure build. Do not migrate, reconfigure, or change their DNS or production services.

## Initial infrastructure target

- GitHub repository as source of truth.
- Google Cloud for hosting.
- Docker-based services.
- Spaceship as domain registrar.
- Cloudflare Free for DNS, CDN and edge protection.
- Neon databases may remain in place initially; inspect current projects, ownership, connection limits, backups and costs before any database migration.

## Suggested public hostnames

Final domain must be confirmed after registration.

- apex domain: DOSCloud company and product catalogue
- www: canonical redirect or website alias
- store: product storefront, if later separated
- account: customer account area, if later separated
- support: customer support area, if later separated

Use DNS records only after the Google Cloud endpoint is provisioned and verified.

## Security

- Never commit API keys, database URLs, OAuth secrets, private keys, service-account JSON or Stripe secrets.
- Store production secrets in Google Secret Manager or an equivalent managed secret store.
- Use least-privilege service accounts.
- Enable HTTPS and secure cookies.
- Configure firewall access deliberately; do not expose administrative ports publicly.
- Keep database backups and test restoration.
- Use separate staging and production configurations.

## Deployment

Start with a simple, independently deployable public website. Add API, checkout, customer accounts, product downloads and licensing integrations incrementally. CI should run linting, tests and build validation before any production deployment.
