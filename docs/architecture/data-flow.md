---
sidebar_position: 4
title: data flow
---

# data flow

the complete flow from a user publishing a file to it appearing in the directory.

---

## end-to-end flow

```mermaid
sequenceDiagram
  participant User
  participant GitHub
  participant Indexer as indexer (GitHub Action)
  participant Index as declared-md/index
  participant Site as directory site (Astro build)

  User->>GitHub: push whoami.md to canonical location
  Note over User,GitHub: e.g. username/username/whoami.md

  Indexer->>GitHub: search for whoami.md files (Code Search API)
  GitHub-->>Indexer: list of matching files

  Indexer->>GitHub: fetch raw file content
  GitHub-->>Indexer: file content

  Indexer->>Indexer: validate against JSON schema

  alt valid
    Indexer->>Index: write to data/people.json
    Index->>Site: trigger rebuild (dispatch or next push)
    Site->>Index: fetch data/people.json at build time
    Site->>Site: generate /people/username HTML
    User->>Site: view profile at /people/username
  else invalid
    Indexer->>Index: write to invalid/whoami/username.md with errors
  end
```

---

## file location priority

```mermaid
flowchart TD
  found["file found by search API"]
  c1{"at canonical\nrepo root?"}
  c2{"at /declared\nrepo root?"}
  c3{"at .github/\ndirectory?"}
  skip["skip: not a canonical location"]
  priority1["priority 1\n(profile_repo)"]
  priority2["priority 2\n(declared_repo)"]
  priority3["priority 3\n(dotgithub)"]
  dedup["deduplication:\nkeep highest priority per subject"]

  found --> c1
  c1 -->|yes| priority1
  c1 -->|no| c2
  c2 -->|yes| priority2
  c2 -->|no| c3
  c3 -->|yes| priority3
  c3 -->|no| skip
  priority1 --> dedup
  priority2 --> dedup
  priority3 --> dedup
```

---

## build-time data loading

```mermaid
flowchart LR
  raw["raw.githubusercontent.com\n/declared-md/index/main/data/people.json"]
  astro["Astro build"]
  pages["static HTML pages\n/people, /people/:handle"]
  pagefind["Pagefind index\n/pagefind/"]

  raw -->|fetch at build time| astro
  astro -->|getStaticPaths| pages
  pages -->|index HTML| pagefind
```

if the fetch fails, Astro continues with an empty array. directory pages render with an empty state. no profile pages are generated.

---
