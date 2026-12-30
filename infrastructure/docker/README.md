# Container Infrastructure

Container configuration will be added after the application runtime and hosting approach are selected.

Conventions:

- Use pinned base-image versions.
- Run application processes as non-root where practical.
- Provide health endpoints for long-running services.
- Keep persistent user uploads outside the container filesystem.
- Inject secrets at runtime from Secret Manager.
- Do not publish database or administrative ports to the public internet.
- Separate services and networks by trust boundary.
