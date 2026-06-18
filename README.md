# SideQuest Cup

**Can you keep matchday online?**

SideQuest Cup is a mobile-friendly cybersecurity lab hub for SOC/NOC thinking, network architecture, IAM access reviews, uptime monitoring, suspicious domain awareness, and scam education using simulated matchday scenarios.

## What this is

A dark, hackeresque portfolio lab hub with multiple sidequest modules:

- **MatchdaySec** — SOC/NOC simulator
- **StadiumNet** — secure event network architecture lab
- **Matchday Uptime** — NOC-style service health dashboard
- **Domain Watch** — suspicious domain / threat awareness dashboard
- **Access Board** — IAM and vendor access review board
- **TicketShield** — phishing and scam awareness lab

## Version 1 scope

This first version includes:

- Polished homepage
- About page
- Reports placeholder page
- Six placeholder sidequest pages
- Mobile-first responsive layout
- Safety disclaimer
- “What this demonstrates” sections for each module

## Safety note

This is an educational cybersecurity project using simulated data only. It is not affiliated with FIFA, the World Cup, teams, stadiums, ticketing providers, broadcast providers, vendors, or event infrastructure. It does not scan, test, monitor, or represent any real-world infrastructure.

## Tech stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Vercel-ready

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Build

```bash
npm run build
```

## Roadmap

1. Build MatchdaySec one-path simulation
2. Build StadiumNet clickable network map
3. Build Access Board and Domain Watch dashboards with mock JSON data
4. Build Matchday Uptime with rotating simulated states
5. Build TicketShield light interactive scam-awareness flow
6. Add project screenshots and writeups to Reports
