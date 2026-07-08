# Prompt Log

Use this file to document meaningful AI interactions during the assignment.

## Entry Template

### Date

`YYYY-MM-DD`

### Goal

Short statement of what you were trying to achieve.

### Exact Prompt

```text
Paste the exact prompt here.
```

### Files / Context Provided

- `path/to/file`
- `path/to/other-file`

### Output Summary

Short summary of what AI returned.

### What I Kept

- Item kept from the AI response

### What I Changed Manually

- Manual improvement or correction

### What AI Missed Or Got Wrong

- Missing edge case
- Weak design choice
- Incorrect assumption

### Reusable?

`yes` or `no`, with a short reason.

---

## Example Entry

### Date

`2026-04-22`

### Goal

Define the first backend and frontend slices from the minimal starter.

### Exact Prompt

```text
I have a minimal Angular + Spring Boot starter for an SD-WAN dashboard assignment.
Help me define:
- backend contracts for organization, site, and device views
- the first Angular routes/screens to implement
- the smallest useful validation steps after each slice

Use deterministic mock data and include the site health aggregation rules.
```

### Files / Context Provided

- `boilerplate/backend/src/main/java/com/example/sdwan/api/SdwanController.java`
- `boilerplate/frontend/src/app/app.component.ts`
- `boilerplate/instruction.md`

### Output Summary

The AI proposed initial endpoint contracts, a sensible screen order, and validation checkpoints for building on top of the starter.

### What I Kept

- Clear endpoint separation
- Incremental implementation order
- Deterministic mock dataset idea

### What I Changed Manually

- Tightened naming
- Reduced overbuilt fields
- Verified the steps against the actual starter structure

### What AI Missed Or Got Wrong

- Needed clearer error-state handling
- Needed a more explicit WAN-only device requirement

### Reusable?

`yes` because it anchors the model to the starter state instead of assuming the dashboard already exists.

---

## Entries

### Date

`2026-07-06`

### Goal

Implement the full assignment on top of the minimal starter: backend contracts, deterministic mock data, site health aggregation, and the Angular Organization -> Site -> Device flow with WAN-only bandwidth history.

### Exact Prompt

```text
Take a look at the project and fill this starter boilerplate with the actual, sensible implementation
```

### Files / Context Provided

- `instruction.md`, `plans.md`, `README.md`
- `backend/src/main/java/com/example/sdwan/api/SdwanController.java`
- `frontend/src/app/app.component.ts` / `.html` / `.css`
- `frontend/src/app/core/models.ts`, `sdwan-api.service.ts`
- `frontend/public/final_dashboard_mock/*.png` reference screenshots

### Output Summary

Reviewed the reference screenshots and instructions, then built: a Spring Boot domain model (Organization/Site/Device/DevicePort) with deterministic in-memory mock data for 5 sites and 9 devices matching the reference counts; REST endpoints for overview, organization, site detail, device detail, and WAN history (with `1h/6h/24h/7d` ranges mapped to different bucket resolutions); 404/400 handling via a `@RestControllerAdvice`; and an Angular app with routed pages (Dashboard, Organization, Site Detail, Device Detail), a shared component library (status badge, stat card, CSS conic-gradient donut chart, SVG line chart, loading/error states), and a per-URL response cache in the API service to avoid refetching unchanged route/range combinations.

### What I Kept

- Site health rule mapping (`HEALTHY`/`DEGRADED`/`DOWN` from device online/offline counts) exactly as specified
- Deterministic WAN history generation seeded by `hash(deviceId, interfaceName)` anchored to server startup time, so repeated requests return identical data within a run
- Resolution-per-range strategy (1m/5m/15m/1h buckets) so payload size stays roughly constant regardless of window width

### What I Changed Manually

- Diverged from the reference organization-page columns ("Healthy/Degraded/Down" device counts) in favor of plain Online/Offline counts, since our device status model is binary (no separate "degraded device" state) and a column that's always zero isn't a coherent contract
- Verified end-to-end in a real headless browser (Playwright) rather than trusting `ng build` alone, which caught a real bug (see below)

### What AI Missed Or Got Wrong

- First pass bound the WAN time-range `<select>` with a plain `[value]` property binding against `*ngFor`-generated `<option>` elements. This is a known Angular timing bug: the dropdown displayed "Last 1 Hour" on initial load even though the underlying signal and fetched data were correctly `6h`. Caught it only by screenshotting the rendered page, not from the build or types. Fixed by switching to `[ngModel]`/`(ngModelChange)`, which Angular's `SelectControlValueAccessor` handles correctly.

### Reusable?

`yes` — the select-binding pitfall (`[value]` vs `[ngModel]` for dynamic native `<select>` options) is a good general Angular lesson, and the deterministic-seed-plus-anchor-time approach for mock time-series is reusable for any assignment needing reproducible fake telemetry.
