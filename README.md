# Semiosis - Natural Language Virtual Machine

**Proof of Coherence Consensus for Natural Language Contracts**

Semiosis is a Natural Language Virtual Machine (NLVM) that uses multi-agent LLM consensus to validate and execute natural language contracts. The system employs a "Proof of Coherence" mechanism where multiple LLM nodes reach consensus through vector similarity analysis.

## Architecture

This project uses a **polyglot monorepo** structure:

```
semiosis/
├── apps/
│   ├── kernel/          # Python FastAPI backend (computational kernel)
│   └── wallet/          # Next.js TypeScript frontend (visual client)
├── packages/
│   └── shared/          # Shared type definitions and schemas
├── infrastructure/      # Docker and deployment configs
├── scripts/             # Build and code generation scripts
└── docs/                # Project documentation
```

## Technology Stack

### Backend (Kernel)
- **Python 3.11+** (required)
- FastAPI 0.109+
- LangChain 0.1+ (LLM orchestration)
- Sentence-transformers 2.0+ (vector embeddings)
- Scikit-learn 1.4+ (PCA, cosine similarity)
- ChromaDB 0.4+ (vector database)

### Frontend (Wallet)
- **Node.js 20.x LTS** (required)
- Next.js 14.x
- React 18.x
- TypeScript 5.x
- Tailwind CSS 3.x

### Build System
- Turborepo (monorepo orchestration)
- JSON Schema → TypeScript + Python Pydantic type generation

## Getting Started

### Prerequisites

- **Node.js 20.x LTS** or higher
- **Python 3.11+** (mandatory - required by sentence-transformers)
- **npm 10.0.0** or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd semiosis
   ```

2. **Install dependencies**
   ```bash
   # Install Node.js dependencies for all workspaces
   npm install

   # Install Python dependencies for kernel
   cd apps/kernel
   pip install -r requirements.txt
   cd ../..
   ```

3. **Generate types from schemas**
   ```bash
   npm run generate:types
   ```

   This generates:
   - TypeScript interfaces: `packages/shared/types/index.ts`
   - Python Pydantic models: `apps/kernel/shared/models.py`

### Development

**Build all applications:**
```bash
npm run build
```

**Run in development mode:**
```bash
# Terminal 1: Run Next.js wallet (port 3000)
npm run dev --workspace=@semiosis/wallet

# Terminal 2: Run Python kernel (port 8000)
cd apps/kernel
python main.py
```

**Clean build artifacts:**
```bash
npm run clean
```

### Build Pipeline

The build system follows this dependency order:
1. **Generate types** from JSON schemas (`packages/shared/schemas/`)
2. **Build shared** package (type definitions)
3. **Build kernel + wallet** in parallel (both depend on shared types)

## Type Generation Workflow

All data contracts are defined as **JSON Schema** files in `packages/shared/schemas/`. The build system automatically generates:

- **TypeScript interfaces** for the wallet app
- **Python Pydantic models** for the kernel app

**When to regenerate types:**
- After modifying any `.schema.json` file
- Before building after pulling schema changes
- Run: `npm run generate:types`

## Project Status

**Current Sprint:** Epic 0 - Foundation & Container Protocol
**Status:** Story 0.1 Complete - Monorepo Initialized

### Completed
- ✅ Polyglot monorepo structure
- ✅ Turborepo build orchestration
- ✅ Python kernel basic structure
- ✅ Next.js wallet basic structure
- ✅ Cross-language type generation from JSON schemas
- ✅ Build system validation

### Next Steps
- Story 0.2: Python Kernel Containerization
- Story 0.3: Next.js Wallet Containerization
- Story 0.4: ChromaDB Vector Database Setup
- Story 0.5: Unified Docker Compose Orchestration

## Documentation

- [Product Requirements Document](docs/prd.md)
- [Architecture Document](docs/architecture.md)
- [Epics & Stories](docs/epics.md)
- [Test Design System](docs/test-design-system.md)
- [Sprint Artifacts](docs/sprint-artifacts/)

## Developer Onboarding

### Quick Commands Reference

```bash
# Install all dependencies
npm install

# Generate types from schemas
npm run generate:types

# Build all apps
npm run build

# Run wallet in dev mode
npm run dev --workspace=@semiosis/wallet

# Run kernel in dev mode
cd apps/kernel && python main.py

# Clean all build artifacts
npm run clean
```

### Directory Structure

- **`apps/kernel/`** - Python FastAPI application
  - `main.py` - FastAPI entry point
  - `requirements.txt` - Python dependencies
  - `shared/models.py` - Auto-generated Pydantic models

- **`apps/wallet/`** - Next.js TypeScript application
  - `app/` - Next.js 14 app router
  - `components/` - React components (to be added)
  - `package.json` - Node.js dependencies

- **`packages/shared/`** - Shared type definitions
  - `schemas/` - JSON Schema source files
  - `types/` - Auto-generated TypeScript interfaces

- **`infrastructure/`** - Docker configurations
  - `kernel.Dockerfile` - Python kernel container (Story 0.2)
  - `wallet.Dockerfile` - Next.js wallet container (Story 0.3)
  - `docker-compose.yml` - Container orchestration (Story 0.5)

### Coding Standards

**TypeScript:**
- Strict mode enabled
- No implicit `any`
- Unused locals/parameters treated as errors
- Path aliases: `@/` (app root), `@shared/` (shared types)

**Python:**
- Type hints required for all function signatures
- Follow PEP 8 style guide
- Use `black` for code formatting
- Use `mypy` for static type checking

## License

[License information to be added]

## Contributing

[Contributing guidelines to be added]
