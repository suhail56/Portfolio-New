# Content input — fill in what you can, delete what you can't

Fill this in (even rough/approximate numbers with `~` are fine — round down,
never up). Paste it back to me in chat or edit this file and tell me; I'll
weave everything into `src/data/portfolio.ts` and the case-study pages.
Anything left blank simply won't be published.

## 1. Metrics — one or two per role is enough

### Creative City Free Zone (Apr 2023 – present)
- Licenses / visas processed through the systems per year: ______
- Staff members or departments using CC Portal: ______
- Uptime / reliability figure you can stand behind: ______
- Anything that got faster or cheaper: e.g. "license renewal went from _ days to _ hours": ______

### Zone Delivery Services (Mar 2021 – Mar 2023)
- Legacy refactor: load time before → after (even rough: "~8s to ~2s"): ______
- API scale: requests/day, or number of client apps consuming them: ______
- Riders / deliveries / transactions the platform handled: ______

### Quest Innovative Solutions (Jul 2020 – Jan 2021)
- Number of client projects shipped: ______
- Anything measurable from the R&D work: ______

## 2. Deep-dives — 2–4 sentences each, bullet fragments are fine

Answer in plain words, no polish needed. I'll do the writing.

### A. Ministry of Economy integration
- What data flows between the authority and the Ministry?
- What made it technically hard (auth, security requirements, formats, reliability)?
- How did you solve it?

### B. Payment gateway integration
- Which gateway? What had to be secure/reliable?
- Anything interesting: reconciliation, failure handling, audit trails?

### C. Legacy refactoring at Zone Delivery
- What did the old codebase look like (structure, not just "it was slow")?
- How did you refactor without breaking production?

### D. Microservices / Docker introduction at Creative City
- What was the monolith/before state?
- What did you split out first and why?

## 3. Diagram corrections (optional)

The new SVG diagrams on each case-study page are inferred topology.
Tell me anything that's wrong — wrong database, missing component,
wrong direction of an arrow — and I'll fix them. E.g.:
"CC Portal actually uses Oracle, not a generic database" /
"the public portal doesn't feed into CC Portal directly."
