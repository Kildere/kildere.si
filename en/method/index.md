# Method: Apps Script with software engineering and AI

Author: Kildere Sobral Irineu · https://www.kildere.si/en/skills/#metodo · updated 2026-12-20 · English translation of the Portuguese original (https://www.kildere.si/metodo/index.md)

I build and maintain systems in Google Apps Script with the code kept outside Google's editor. The project lives in a local folder, synced by clasp and versioned in Git, and AI agents (Claude Code and Codex) create, fix and adjust the code directly in the project, under rules I write. Staging and production are separate, and production only receives a change with a human decision.

> AI speeds things up. The decision stays human.

## Flow

1. **Request** — in plain language, becomes a task with acceptance criteria
2. **Agent in the code** — Claude plans and reviews, Codex executes
3. **Git and tests** — every step recorded, tests outside the platform
4. **Staging** — the agent publishes only to the test environment
5. **Production** — only with my confirmation

## Tools and roles

- **Google Apps Script**: The platform: a Web App on the Department's domain, Sheets as the database, Drive as the repository.
- **clasp**: The bridge: moves the Apps Script project to a local folder and back, and publishes by deployment ID.
- **Git**: The memory: one commit per plan item, with the code of each change.
- **Claude Code**: The architect and reviewer: plan, specification, review of what was done.
- **Codex**: The executor: writes the code, runs the scripts and publishes to staging.
- **AGENTS.md and CLAUDE.md**: The manual I write: reading order, boundaries, inviolable rules and when to stop and ask.

## The cycle, step by step

| # | Step | What happens | Evidence |
|---|---|---|---|
| 1 | Projeto local | clasp brings the Apps Script project into a folder; Git records every step. | SisGEAEI: 412 commits, no padrão F<frente>-<item>. |
| 2 | Regras para o agente | An execution manual with reading order, boundaries, inviolable rules, Apps Script pitfalls and the moment to stop and ask. Dedicated skills for recurring tasks. | AGENTS.md and the atualizar-pac-sisgeaei skill (SisGEAEI); CLAUDE.md (SisCPAD). |
| 3 | Papéis definidos | Claude plans and reviews; Codex executes. One AI checks the other's analysis, claim by claim. | SisGEAEI, division of roles decided on July 11, 2026. |
| 4 | Tarefa com critério de aceite | The request becomes a specification with acceptance criteria. The agent changes the code directly in the project and the tests run outside the platform. | SisGEAEI: task prompts and 66 test scripts. |
| 5 | Staging | The agent publishes only to the test environment. I check it at /dev; users validate at /exec, on a fixed address. | SisGEAEI, PEE-PB and SisCPAD. |
| 6 | Produção com decisão humana | A safe-publishing script requires a clean Git state, makes a dated backup, asks for confirmation, updates only the fixed deployment and logs the build. Agents do not publish to production. | clasp-push-seguro.ps1 (SisGEAEI); push.ps1 and publicar.ps1 (PEE-PB). |
| 7 | Manutenção no mesmo ciclo | Fixes and adjustments follow the same path: the agent reads the rules, makes the change, tests it and pushes to staging; I approve and promote. | SisCPAD in use, at version 24. |

## Locks

- Production is off-limits to AI agents.
- The agent publishes only to staging, and only through the script.
- One source code, two Apps Script projects: the environment comes from Script Properties, never from a flag or a branch.
- The production address never reads the test spreadsheet.
- An out-of-scope request goes into a triage queue, not into code.
- One AI reviews the other; I decide what goes in.

## Structure of a project (SisGEAEI)

```
sisgeaei/
├── AGENTS.md                  agents' execution manual
├── src/gas/
│   ├── Code.gs                facade
│   ├── servicos/              business rules
│   ├── RBAC.gs                roles and access scope
│   ├── Config.gs              environment via Script Properties
│   ├── .clasp.dev.json        staging project
│   └── .clasp.prod.json       production project
├── scripts/
│   └── clasp-push-seguro.ps1  safe publishing
├── prompts/                   tasks with acceptance criteria
└── pac/pac_state.json         master plan: workstreams and items
```

## Numbers

- **412** — commits in SisGEAEI, one per plan item
- **66** — test scripts in SisGEAEI
- **1 → 2** — one source code, two Apps Script projects: staging and production
- **≈ 7 days** — from the approved law to SisPAFIR's tested MVP

## Where it was applied

- **SisGEAEI** (In staging) — Full cycle: clasp, Git, AGENTS.md, two agents and safe publishing. https://www.kildere.si/en/projects/sisgeaei/
- **SisCPAD** (In use) — clasp, separate environments and CLAUDE.md. Maintained in the same cycle up to version 24. https://www.kildere.si/en/projects/siscpad/
- **PEE-PB 2026** (Approved · awaiting rollout) — Staging and production decided by URL, a build stamp and publishing by deployment ID. https://www.kildere.si/en/projects/pee-pb/
- **SisPAFIR** (Ready for demo) — clasp and idempotent deployment. From the law to a tested MVP in about a week. https://www.kildere.si/en/projects/sispafir/

## Limits (do not overstate)

- The full cycle, with Git and two agents, is documented in SisGEAEI. SisCPAD, SisPAFIR and PEE-PB use clasp and publishing scripts, but did not have Git at the time of the cost estimates.
- In use: SisCPAD. SisGEAEI in staging; PEE-PB approved, not yet in use; SisPAFIR awaiting the governor's signature on the law.
- The Apps Script applications use a spreadsheet as their database. Migration to Django and PostgreSQL is designed for some of them and implemented in SisForm.
- This is AI-assisted development with a human decision: the AI writes code; architecture, rules and publishing to production are mine.

## Keywords

Google Apps Script · GAS · clasp · Git · Claude Code · Codex · AI agents · AI-assisted development · AGENTS.md · prompt engineering · skills · staging and production · fixed deployment · safe publishing · Web App · Google Sheets · Google Drive

## Contact

- LinkedIn: https://www.linkedin.com/in/kilderesobralirineu/
- Email: kilderesobral@gmail.com
- WhatsApp: +55 83 99902-2201

---

[Kildere Sobral Irineu](https://www.linkedin.com/in/kilderesobralirineu/)  
Systems Analyst and Developer - AI  
Business Administrator - MBA in Management  
Phone / WhatsApp +55 83 99902-2201
