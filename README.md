# Bethany Hillcrest Hospital website

React + TypeScript + Vite frontend for the Bethany Hillcrest Hospital locations currently included in this site:
- Olposimoru, Narok County
- Menengai West, Rongai, Nakuru County

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deployment

Designed for Vercel:
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Research and content notes

The location details and service directory summaries were checked against the Kenya Master Health Facility Registry:
- Olposimoru: Facility 23825, listed as KEPH Level 3 and operational.
- Menengai West: Facility 23758, listed as KEPH Level 4 and operational.

The registry records list both facilities as open 24 hours. This is presented as directory information, not a live confirmation of staffing or department availability. Confirm opening arrangements, exact services, current licences, contacts and addresses with hospital management before public launch.

The current public website intentionally does not reuse the old Kiamunyi telephone number or email against the Olposimoru and Menengai West locations. Public records also show other Bethany Hillcrest-named facilities; their ownership/relationship to this two-location website must be confirmed before adding them.

## Important launch requirements

- Replace the temporary generic brand mark with the hospital's approved logo.
- Add verified phone numbers, email addresses and physical directions for each location.
- Confirm all service lists, classifications, operating hours and licensing details with management.
- Add a privacy notice and secure backend before collecting appointment or patient information.
- The current website contains no working appointment/enquiry submission form and does not collect patient data.
