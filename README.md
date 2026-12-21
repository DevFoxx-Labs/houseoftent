# House of Tent

Rent our tents and pandals inside the Magh Mela at Prayagraj, so visitors can live the Mela the
way Kalpvasis do. Sister project of the Magh Mela site (`../maaghmela`), same stack and standards.

- **Product:** [docs/plan/PRD.md](docs/plan/PRD.md)
- **Design:** [docs/design/DESIGN.md](docs/design/DESIGN.md) · images: [docs/design/image-prompts.md](docs/design/image-prompts.md)
- **How features work:** [docs/features/](docs/features/README.md)
- **Rules for contributors / agents:** [AGENTS.md](AGENTS.md)
- **Open items:** [docs/known-gaps.md](docs/known-gaps.md) · [docs/owner-todo.md](docs/owner-todo.md) · [changes/CHANGELOG.md](changes/CHANGELOG.md)

## Run

```bash
pnpm install
cp .env.example .env.local   # fill in what you have; unset = visible placeholders
pnpm dev                     # http://localhost:3000
```

## Verify before "done"

```bash
pnpm typecheck && pnpm lint && pnpm check && pnpm build
```

`pnpm check` runs the legal/consent, content and security guards in `scripts/` (Node 24, no extra packages).
