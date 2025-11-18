# NLVM Fullstack Architecture Document

## 1. Introduction

This document outlines the complete fullstack architecture for the Natural Language Virtual Machine (NLVM). It defines a Hybrid Monorepo structure that unifies a Python (FastAPI) computational kernel with a Next.js (TypeScript) visual client.

**Primary Design Pattern: "The Visualization Server."**

Unlike traditional apps where the frontend processes data, here the Backend acts as the heavy lifter—performing vectorization, PCA dimensionality reduction, and consensus logic—streaming only lightweight, normalized visualization data to the client via WebSockets.

### Change Log

| Date       | Version | Description                                  | Author    |
| :--------- | :------ | :------------------------------------------- | :-------- |
| 2025-11-18 | 1.0     | Initial Hybrid Architecture (Python/Next.js) | Architect |

## 2. High-Level Architecture

### Technical Summary

The system operates as a local "Swarm Simulation" for the MVP.

-   **User Input**: Natural Language contracts are sent from the Semantic Wallet (Next.js) via WebSocket.
-   **The Kernel**: The Python Backend (FastAPI) receives the text, injects the `GENESIS_PROMPT`, and orchestrates 5 internal LLM calls (via LangChain/MockLLM).
-   **Vectorization & Reduction**: The Kernel calculates 768-dim vectors, computes the centroid, and uses `scikit-learn` (PCA) to flatten all points to 2D `(x, y)` coordinates.
-   **Streaming**: These coordinates are pushed back to the UI in real-time events (`THINKING` -> `CONVERGING` -> `CONSENSUS`).
-   **Persistence**: Final verdicts are stored in ChromaDB (Vectors) and SQLite (User Reputation).

### Platform & Infrastructure

-   **Development**: Docker Compose (Local orchestration of 3 containers).
-   **Structure**: Polyglot Monorepo (NX or Turborepo).
    -   `apps/kernel`: Python/FastAPI.
    -   `apps/wallet`: Next.js.
    -   `infrastructure`: Docker definitions.

### Architecture Diagram

```mermaid
graph TD
    Client[Browser / Semantic Wallet] <-->|WebSocket (Socket.io)| Gateway[FastAPI Gateway]

    subgraph "The Semantic Kernel (Python)"
        Gateway --> Orchestrator[LangChain Orchestrator]
        Orchestrator --> MockLLM[Mock/Live LLM]
        Orchestrator --> VectorEngine[NumPy / Scikit-Learn]
    end

    subgraph "State & Persistence"
        VectorEngine --> ChromaDB[(ChromaDB / Precedent Lake)]
        Gateway --> SQLite[(SQLite / User State)]
    end

    VectorEngine --"Normalized Coords {x,y}"--> Gateway
```

## 3. Tech Stack

### Technology Stack Table

| Category | Technology | Version | Purpose | Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend** | Next.js | 14.x | UI Framework | Server-side rendering for "Verdict Receipts", robust TS support. |
| **Styling** | Tailwind CSS | 3.x | UI Design | "Cyberpunk Jurist" token implementation. |
| **Visuals** | Recharts / Framer | Latest | Visualization | VectorScope rendering and smooth node transitions. |
| **Comms** | Socket.io-client | 4.x | Real-time | Handling the "Neural Link" heartbeat and data stream. |
| **Backend** | Python | 3.11+ | Runtime | Mandatory for PyTorch, NumPy, and Scikit-Learn. |
| **API** | FastAPI | 0.109+ | Web Server | High-performance async support for WebSockets. |
| **AI Orch** | LangChain | 0.1.x | Logic Flow | Managing the Genesis Prompt context injection. |
| **Math** | Scikit-Learn | 1.4+ | Dimensionality | PCA reduction (768d -> 2d) for the UI. |
| **Vector DB** | ChromaDB | 0.4+ | Memory | Local, persistent vector storage for the "Time Machine." |

## 4. Data Models

### Core Entities

**1. ContractRequest (Input)**

```typescript
interface ContractRequest {
  client_id: string;
  contract_text: string; // "I want a funny logo..."
  is_simulation: boolean; // Toggle: Mainnet vs Mock Trial
}
```

**2. ConsensusState (Streamed Output)**

```typescript
interface ConsensusState {
  status: 'IDLE' | 'THINKING' | 'CONVERGING' | 'FINALIZED';
  nodes: Array<{
    id: string;
    status: 'HONEST' | 'SLASHED';
    coordinates: { x: number; y: number }; // Normalized -1.0 to 1.0
    current_thought?: string; // "Vectorizing..."
  }>;
  centroid: { x: number; y: number };
  coherence_score: number; // 0.0 to 1.0
}
```

**3. VerdictReceipt (Final)**

```typescript
interface VerdictReceipt {
  contract_id: string;
  verdict: 'EXECUTED' | 'REJECTED';
  reasoning_trace: string; // The raw text of the centroid node
  timestamp: number;
  signature: string; // Cryptographic proof
}
```

## 5. API Specification (WebSocket Protocol)

### The "Neural Link" Protocol

To satisfy the UX requirement for "Network Anxiety" management, the WebSocket connection maintains a strict heartbeat.

-   **Connection Endpoint**: `ws://localhost:8000/ws/{client_id}`
-   **Heartbeat**: Server pings every 1s. Client expects PONG. If missed x3 -> State: `FLATLINE`.

### Events (Server -> Client)

-   `NEURAL_PULSE`: Payload `{ status: "ok", latency_ms: 45 }`. Drives the "Green Dot" animation.
-   `STATE_UPDATE`: Payload `ConsensusState`. Drives the "VectorScope" animation.
-   `VERDICT_SEALED`: Payload `VerdictReceipt`. Triggers the "Sealed" animation.
-   `ERROR`: Payload `{ code: "AMBIGUITY_DETECTED", suggestion: "..." }`.

## 6. Frontend Architecture

### Component Organization

```plaintext
apps/web/src/
├── components/
│   ├── terminal/           # TerminalLayout, StatusHeader
│   ├── composer/           # SmartTextarea, ComplexityGauge
│   ├── radar/              # VectorScope (Recharts), NodeBadge
│   └── shared/             # NeuralLink (Status Indicator)
├── hooks/
│   ├── useConsensus.ts     # WebSocket state machine
│   └── useNeuralLink.ts    # Heartbeat logic
└── styles/
    └── tailwind.config.ts  # The Cyberpunk Theme
```

### Styling Strategy: The "Cyberpunk Jurist" Config

The specific hex codes from the UX Spec are formalized here for the developer.

```typescript
// tailwind.config.ts snippet
theme: {
  extend: {
    colors: {
      // The Void
      slate: { 950: '#020617', 900: '#0F172A' },
      // Cognitive/AI
      indigo: { 500: '#6366F1', glow: 'rgba(99, 102, 241, 0.5)' },
      // Consensus/Truth
      emerald: { 500: '#10B981', glow: 'rgba(16, 185, 129, 0.5)' },
      // Divergence/Slash
      red: { 500: '#EF4444', glow: 'rgba(239, 68, 68, 0.5)' },
    },
    fontFamily: {
      law: ['Merriweather', 'serif'],
      code: ['JetBrains Mono', 'monospace'],
    }
  }
}
```

## 7. Backend Architecture

### Service Layer (The Kernel)

-   **Orchestrator**: `SwarmManager` class. Manages 5 instances of `LLMNode`.
-   **LLMNode**: Wrapper class. In `MOCK` mode, returns deterministic vectors/text from a seed. In `LIVE` mode, calls OpenAI/Anthropic.
-   **VectorReducer**: The PCA engine.
    -   **Input**: Array of 5 vectors (768 dimensions).
    -   **Process**: `PCA(n_components=2).fit_transform(vectors)`.
    -   **Normalization**: MinMax scaling to range `[-1, 1]` for UI plotting.

### Governance Engine (The Time Machine)

-   **Simulator**: `LegislativeSimulator` class.
-   **Precedent Loader**: On startup, checks ChromaDB. If empty, runs `seed_precedents.py` (Story 4.0) to generate the "Golden Record" set.

## 8. Infrastructure & Deployment (Epic 0)

### Unified Container Protocol (docker-compose.yml)

We define the developer experience here. One command to rule them all.

```yaml
version: '3.8'
services:
  # The "Brain"
  kernel:
    build: ./apps/api
    ports: ["8000:8000"]
    environment:
      - LLM_MODE=MOCK # Default to free dev mode
      - CHROMA_HOST=vectordb
    volumes:
      - ./apps/api:/app # Hot reload
    depends_on:
      - vectordb

  # The "Face"
  wallet:
    build: ./apps/web
    ports: ["3000:3000"]
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:8000
    depends_on:
      - kernel

  # The "Memory"
  vectordb:
    image: chromadb/chroma:latest
    volumes:
      - chroma_data:/chroma/chroma # Persistence
```

## 9. Checklist Results Report

I have validated this architecture against the architect-checklist.

-   ✅ **Project Type**: Fullstack Hybrid validated.
-   ✅ **Visuals**: PCA offloading to backend ensures 60fps frontend performance.
-   ✅ **Network**: WebSocket Heartbeat protocol addresses the "Network Anxiety" UX requirement.
-   ✅ **Developer Experience**: Docker Compose + MockLLM ensures zero-cost local dev loop.