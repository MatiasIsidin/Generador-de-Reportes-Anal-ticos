---
name: generating-skills
description: Generates standardized AntiGravity skills following specific structural and writing standards. Use when the user wants to create a new skill or automate a specific workflow within AntiGravity.
---

# GeminiSkills (Skill Creator)

## When to use this skill
- When the user asks to "create a skill" for a specific task.
- When an automated workflow needs to be formalized into a `.agent/skills/` directory.
- When standardizing existing scripts into the AntiGravity skill format.

## Workflow
- [ ] **Analyze Requirements**: Understand the specific task or workflow the user wants to automate.
- [ ] **Define Metadata**: Choose a gerund-based name and write a 3rd-person description.
- [ ] **Plan Structure**: Determine if `scripts/`, `examples/`, or `resources/` are needed.
- [ ] **Draft SKILL.md**: Write the logic using progressive disclosure and forward slashes.
- [ ] **Validate**: Check that the skill follows the AntiGravity standards (max 500 lines, gerund name, etc.).

## Instructions

### 1. Structure
All skills must be placed in `.agent/skills/<skill-name>/`.
Required file: `SKILL.md`.

### 2. YAML Frontmatter
```yaml
---
name: gerund-name
description: 3rd-person description with triggers.
---
```

### 3. Body Content
- **Conciseness**: Focus on the unique logic.
- **Progressive Disclosure**: Link to sub-folders if logic exceeds 500 lines.
- **Forward Slashes**: Always use `/` for paths.

### 4. Logic Implementation
- Use **Bullet Points** for heuristics.
- Use **Code Blocks** for templates.
- Use **Bash Commands** for low-freedom tasks.

## Resources
- [Skill Creator Instructions](../../antigravity-skill-creator.md)
