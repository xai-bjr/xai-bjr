# TechValorPK — Engineering Portfolio Brief

**Independent software developer · Student builder · Systems & AI explorer**

TechValorPK is an independent project portfolio documenting practical software, local-first AI experiments, and systems-oriented engineering work. The portfolio deliberately distinguishes prototypes, alpha software, and working application builds from production services or independently validated products.

## Technical themes

### 1. Local-first intelligence

**Zephyron AI** is a Linux-primary local document assistant. Its data path is:

\`Local files → parsers → SQLite document/chunk store → BM25 retrieval → optional local embeddings → Ollama inference\`

Lexical indexing and search work without an LLM. Model-powered answers and semantic retrieval require a local Ollama service. The project is at **0.5.0 alpha**; GPU performance has not been benchmarked and no signed binary package is published.

- Source: https://github.com/xai-bjr/ZEPHYRON-AI
- Architecture: https://github.com/xai-bjr/ZEPHYRON-AI/blob/main/docs/ARCHITECTURE.md
- Security notes: https://github.com/xai-bjr/ZEPHYRON-AI/blob/main/docs/SECURITY.md

### 2. Digital provenance and evidence

**TraceSeed** is a local-first visual provenance workspace. It models file artefacts, transformation relationships, fingerprints, and event history. It can hash selected files with SHA-256, maintain a hash-linked event history, sign manifests with browser-generated ECDSA P-256 keys, and optionally request and verify RFC 3161 timestamp tokens.

The project intentionally distinguishes user-described transformation claims from filesystem-observed events. Its optional Windows Event 4663 integration reports OS audit data only when the required SACL and audit policy are configured. Local administrators can alter local audit settings and logs. The watcher can miss short-lived changes between polls.

- Source: https://github.com/xai-bjr/TraceSeeds
- Windows attribution notes: https://github.com/xai-bjr/TraceSeeds/blob/main/docs/windows-attribution.md
- Native integrations: https://github.com/xai-bjr/TraceSeeds/blob/main/docs/native-integrations.md

**Status: 0.4 experimental prototype.** External timestamping depends on an operator-selected TSA and trust bundle. No independent security review or certification is claimed.

### 3. Operational application workflows

**LibraryPro** is a Flask + SQLite library-management application. Its implemented scope includes staff roles, catalogues, member records, circulation, fine payments, audit history, CSV reports, and validated database backup/restore. Its README documents 16 automated test methods and a Docker deployment configuration.

- Source: https://github.com/xai-bjr/LibraryPro
- Tests: https://github.com/xai-bjr/LibraryPro/tree/main/tests

**ReportForge** explores a reporting workspace with a browser editor and Flask backend. The backend documents workspace isolation, roles, audit history, and revocable read-only report links. GitHub Pages serves only its static browser preview; it does not host the Flask backend.

- Source: https://github.com/xai-bjr/ReportForge-Complete-Enterprise-Landing-Page

## Additional projects

- **Atelier** — browser-based local-first chat interface for Groq and Ollama. Conversations, settings, and provider keys stay in browser localStorage, which is not encrypted by Atelier.
  - https://github.com/xai-bjr/Atelier
- **Zirak AI** — Windows desktop workspace built around local Ollama models. Current status is an engineering preview; builds are unsigned and not independently security-certified.
  - https://github.com/xai-bjr/Zirak-AI

## Current technical interests

Computer networking, Linux systems, deployment discipline, local model execution, and the fundamentals of performance-oriented computing.

These are active learning directions, not claims of professional experience or benchmarked expertise.

## Engineering standard

- Describe implemented behaviour, not planned features, as current capability.
- Link to source, architecture, and tests wherever available.
- State deployment boundaries and known limitations.
- Avoid claiming production readiness, independent security certification, GPU acceleration, or benchmark results without evidence.

## Contact

- GitHub: https://github.com/xai-bjr
- Portfolio: https://xai-bjr.github.io/xai-bjr/
- Email: bjr.xai@gmail.com
