---
sidebar_position: 1
title: overview
---

# CLI

`declared-md` is a Node.js CLI for creating, validating, and previewing declared-md profile files.

---

## install

no install required -- use via `npx`:

```bash
npx declared-md <command>
```

or install globally:

```bash
npm install -g declared-md
```

---

## commands

| command | description |
| --- | --- |
| [`init`](/cli/init) | create a new profile file interactively |
| [`validate`](/cli/validate) | validate a file against its schema |
| [`preview`](/cli/preview) | start a local server to preview the profile |

---

## version

```bash
npx declared-md --version
```

---

## source

the CLI source is at [github.com/declared-md/validator](https://github.com/declared-md/validator).

JSON schemas are in [github.com/declared-md/spec](https://github.com/declared-md/spec) under `schemas/`.
