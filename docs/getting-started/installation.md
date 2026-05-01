---
sidebar_position: 1
title: installation
---

# installation

the declared-md CLI is a Node.js package. you can use it without installing via `npx`, or install it globally.

## prerequisites

- Node.js 18 or later
- npm, yarn, or pnpm

## using npx (recommended)

no installation required. run any command directly:

```bash
npx declared-md init whoami
npx declared-md validate ./whoami.md
npx declared-md preview ./whoami.md
```

## global install

```bash
npm install -g declared-md
```

then run without `npx`:

```bash
declared-md init whoami
declared-md validate ./whoami.md
declared-md preview
```

---

## next step

[create your first whoami.md](/getting-started/your-first-whoami)
