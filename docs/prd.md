# Natural Language Virtual Machine (NLVM) Product Requirements Document (PRD)

## 1. Goals and Background Context

### Goals

- **Validate "Proof of Coherence":** Implement the Python-based consensus engine where 5+ nodes reach agreement on subjective inputs via vector triangulation (Cosine Similarity > 0.85).
- **Deploy "Semantic Wallet" UI:** Launch the React-based interface allowing users to submit Natural Language contracts ("Prose") and visualize real-time node consensus ("Vector Radar").
- **Implement "Governance by Simulation":** Build the LegislativeSimulator to backtest proposed System Prompts against a "Precedent Lake" of historical cases, calculating Stability Scores and Flip Rates.
- **Demonstrate "Subjective Escrow":** Execute a live end-to-end test case (e.g., the "Alice & Bob Logo" scenario) where the network correctly slashes an incoherent node (the "Cake Recipe" attack).

### Background Context

Current blockchain technology hits a "Semantic Barrier"—it is mathematically perfect but semantically blind. Smart contracts operate on rigid binary logic ("Code is Law"), making them vulnerable to exploits that violate the intent of the agreement and unsuitable for the 99% of global commerce that relies on subjective quality (e.g., "fair use," "high quality," "offensive content").

The Natural Language Virtual Machine (NLVM) bridges this gap by treating Natural Language as executable code. By using a decentralized swarm of LLMs to interpret intent and creating a "Subjective State Machine," we enable "Truthful" computing rather than just "Trustless" execution. The addition of a Legislative Simulator ensures that the "Constitution" (System Prompts) can evolve safely, preventing radical rewrites of history by simulating the impact of new laws before they pass.

### Change Log

| Date       | Version | Description                                                      | Author |
|------------|---------|------------------------------------------------------------------|--------|
| 2025-11-18 | 1.0     | Initial Draft including Consensus & Governance logic             | PM     |
| 2025-11-18 | 1.1     | Added Reputation Logic & UI Specs                                | PM     |
| 2025-11-18 | 1.2     | Added AI Co-Pilot, Mock Trial, and Hybrid Python/Next.js Stack | PM     |
| 2025-11-18 | 2.0     | Finalized Epics (Golden Record, Vector Reducer)                  | PM     |

## 2. Requirements

### Functional Requirements (FR)

#### Core Consensus Engine

- **FR1 - Genesis Injection:** Every Validator Node MUST inject the immutable GENESIS_PROMPT_v1.0 (Tier 0 Axioms) into the context window before any transaction data. This prompt is hard-coded and cannot be altered by governance.
- **FR2 - Semantic Interpretation:** The system MUST execute the "Interpretation Framework" steps defined in the Genesis Prompt: Context Loading -> Fact Extraction -> Gap Analysis -> Vector Alignment -> Verdict Generation.
- **FR3 - Priority of Intent:** The Consensus Engine MUST enforce "The Principle of Intent" (Axiom 3). If a node's reasoning_trace prioritizes syntax over obvious intent (based on vector comparison with the swarm), it MUST be flagged as incoherent.
- **FR4 - Strict JSON Output:** The Validator Node output MUST conform exactly to the JSON schema defined in the Genesis Prompt, containing node_id, coherence_check (ambiguity/clarity), reasoning_trace, verdict, and confidence_score.
- **FR5 - Vectorization of Reasoning:** The system MUST vectorize the reasoning_trace text field to calculate the "Consensus Vector." This vector is used to determine slashing, not just the binary verdict.
- **FR10 - Semantic Firewall:** The system MUST reject transactions that are syntactically valid but semantically invalid (high "Intent Divergence") as demonstrated in CASE_ID_MAL_009.
- **FR11 - Reputation Vector Updates:** Upon a "Bad Faith" verdict, the system MUST mathematically update the User's Identity Vector, permanently degrading their reputation score and increasing their future Cognitive Gas fees.

#### Semantic Wallet & UI

- **FR6 - Natural Language Input:** The wallet interface MUST allow users to input "Prose" contracts that are passed directly to the Fact Extraction layer.
- **FR7 - Real-Time Visualization:** The UI MUST render the reasoning_trace vectors of the 5 simulation nodes on a 2D plane ("Vector Radar") to visualize the "Truth of the Swarm."

#### Governance & Simulation

- **FR8 - Constitutional Tiering:** The system MUST support a tiered prompt architecture where Tier 1 (Bill of Rights) and Tier 2 (Statutes) are appended to the immutable Tier 0 Genesis Prompt.
- **FR9 - Simulation Execution:** The LegislativeSimulator MUST be able to swap Tier 1/2 prompts and re-run historical inputs to generate "Impact Reports" (Stability Score/Flip Rate).

### Non-Functional Requirements (NFR)

- **NFR1 - Model Determinism:** While LLMs are probabilistic, the JSON structure must be 100% deterministic. Any output that fails JSON parsing is immediately discarded as a "Faulty Node."
- **NFR2 - Coherence Threshold:** The system requires a minimum Cosine Similarity of 0.85 among >66% of nodes to consider a block "Finalized."
- **NFR3 - Latency:** The "Subjective Escrow" decision cycle (Prompt Injection -> Inference -> Vector Consensus) must complete in under 10 seconds for the MVP simulation.
- **NFR4 - Axiomatic Supremacy:** The system must reject any user contract attempting to override Tier 0 Axioms (as defined in the Supremacy Clause) before it even reaches the consensus pool.

### Compatibility Requirements (CR)

- **CR1 - Model Agnostic:** The protocol must be compatible with any LLM capable of following the Genesis Prompt instructions (tested on Llama-3-8b and all-MiniLM-L6-v2 for embeddings).
- **CR2 - Vector Storage:** The state database must support vector dimensionality consistent with the chosen embedding model (e.g., 384 dimensions for MiniLM).

## 3. User Interface Design Goals

### Overall UX Vision

A "Consensus Client" with a "Cyberpunk Jurist" aesthetic (Dark Mode, Neon, Serif/Monospace split). It functions as an IDE for legal intent, bridging the gap between abstract human language and concrete machine logic.

### Key Interaction Paradigms

- **Active Constitutional Drafting (AI Co-Pilot):** Real-time syntax highlighting for vague "legalese." Hovering over ambiguous words (e.g., "funny") suggests precedent-backed replacements (e.g., "Satirical") to prevent slashing.
- **Radical Transparency (Drill-Down):** The "Vector Radar" is interactive. Clicking a node reveals its "Brain"—the raw token stream and reasoning trace—demystifying the "Black Box."
- **Mock Trial Mode (Pre-Flight):** A global toggle [Mainnet | Simulation]. Simulation mode shifts the visual theme to "Blueprint/Wireframe," allowing risk-free testing of contracts against the swarm before staking real assets.

### UI Component Roadmap

#### Layouts

- **TerminalLayout:** Fixed width, glassmorphism edges, status bar.
- **SplitPane:** Left (Prose Input), Right (Vector Radar).

#### Input Primitives

- **SmartTextarea:** Syntax highlighting for legal entities/variables.
- **ComplexityGauge:** Visualizes reasoning cost (Low/Med/High).

#### Data Display

- **VectorScope:** WebGL/Canvas radar for real-time node triangulation.
- **NodeBadge:** Status indicators (Thinking, Aligned, Slashed).
- **VerdictCard:** The "Receipt" with copy-to-clipboard JSON seal.

#### Feedback

- **CoherenceBar:** Progress bar filling as consensus is reached.

## 4. Technical Assumptions

### Repository Structure: Monorepo

- **Decision:** Monorepo (Turborepo or Nx).
- **Rationale:** The Python Consensus Engine and React Frontend are tightly coupled by the shared "Genesis Prompt" and JSON schemas. Keeping them in one repo ensures type safety (via generated types from JSON schemas) and easier integration testing of the "Mock Trial" mode.

### Service Architecture: Hybrid (Python + Node.js)

- **Backend (The Swarm):** Python (FastAPI).
- **Why:** Mandatory for sentence-transformers, scikit-learn (Cosine Similarity), and PyTorch. Node.js cannot handle the vector math efficiently.
- **Frontend/BFF:** Next.js (TypeScript).
- **Why:** Best-in-class React support for the VectorScope visualization and server-side rendering for the "Verdict Receipt" SEO/sharing.

### Communication: WebSockets (Socket.io or FastAPI Websockets)

- **Why:** The "Vector Radar" requires real-time streaming of node states (Thinking -> Vectorizing -> Consensus). REST is too slow for the "Live Consensus" feel.

### Database & State

- **Vector Database:** ChromaDB (Local/Embedded for MVP) or Pinecone.
- **Why:** We need to store the "Precedent Lake" (historical vectors) to run the LegislativeSimulator.
- **Primary Ledger:** SQLite (for MVP) or PostgreSQL.
- **Why:** To store the relational data (User ID, Transaction History, $COG balance).

### Testing Requirements

- **Unit:** pytest for the Python Consensus Engine (testing the math), Vitest for React components.
- **Integration:** A custom "Swarm Test" harness that spins up 5 local Python processes to simulate the network and asserts that "Node E" is slashed in the "Cake Recipe" scenario.

## 5. Epic List

- **Epic 0: Infrastructure & The Container Protocol**
  - **Goal:** Establish the monorepo and docker-compose orchestration for Python, Next.js, and ChromaDB.
- **Epic 1: The Semantic Kernel (Python Core)**
  - **Goal:** Build the Consensus Engine, Genesis Prompt injection, MockLLM, and CLI output.
- **Epic 2: The Semantic Wallet (Frontend Foundation)**
  - **Goal:** Initialize Next.js, "Cyberpunk Jurist" layout, and WebSocket streaming.
- **Epic 3: The "Vector Radar" & Radical Transparency**
  - **Goal:** Implement real-time visualization (VectorScope) and Drill-Down inspection.
- **Epic 4: Governance & The "Time Machine"**
  - **Goal:** Implement Legislative Simulator, "Golden Record" seeding, and Mock Trial mode.
- **Epic 5: End-to-End Polish & The "Semantic Firewall"**
  - **Goal:** Finalize the "Alice & Bob" scenario and implement the "Bad Faith" regression suite.

## 6. Epic Details

### Epic 0: Infrastructure & The Container Protocol

- **Story 0.1: Monorepo Initialization:** Configure apps/web, apps/api, packages/shared with Turborepo/Nx.
- **Story 0.2: Docker Compose Orchestration:** Create docker-compose.yml spinning up Python Kernel, Next.js, and ChromaDB volumes.

### Epic 1: The Semantic Kernel (Python Core)

- **Story 1.1: Vector Engine Skeleton & MockLLM:** Implement MockLLM class to return deterministic vectors for testing without API costs.
- **Story 1.2: Genesis Prompt Injection System:** Ensure GENESIS_PROMPT_v1.0.md is prepended to every request context.
- **Story 1.3: The Vector Reducer (PCA & Normalization):** Implement reduce_dimensions(vectors) in Python to send normalized 2D (x,y) coordinates to the frontend.
- **Story 1.4: CLI Verdict Output:** Enable nlvm-judge --contract "text" to output strict JSON verdicts.

### Epic 2: The Semantic Wallet (Frontend Foundation)

- **Story 2.1: Cyberpunk Shell & Terminal Layout:** Build responsive glassmorphism layout with Serif/Mono typography split.
- **Story 2.2: Smart Text Input (The Composer):** Implement SmartTextarea and ComplexityGauge for contract drafting.
- **Story 2.3: WebSocket State Streaming:** Connect frontend to backend via WebSockets to display real-time "System Log" status updates.

### Epic 3: The "Vector Radar" & Radical Transparency

- **Story 3.1: The VectorScope (Canvas/SVG Renderer):** Render nodes and centroid using Recharts/VisX based on API-provided 2D coordinates.
- **Story 3.2: Drill-Down Inspection:** Click node to reveal raw reasoning_trace JSON in sidebar.
- **Story 3.3: Active Constitutional Drafting (AI Co-Pilot):** Client-side regex check for ambiguous words ("funny", "cool") with tooltip suggestions.

### Epic 4: Governance & The "Time Machine"

- **Story 4.0: The "Golden Record" Seed Script:** Python script to bootstrap ChromaDB with 50-100 synthetic precedents for Day 1 simulation.
- **Story 4.1: Precedent Lake Persistence:** Write finalized verdict vectors to ChromaDB.
- **Story 4.2: Mock Trial Mode (Simulation Toggle):** Global toggle to switch UI to "Wireframe" theme and flag requests as mock=True.
- **Story 4.3: The Legislative Simulator Logic:** Endpoint to run Counter-Factual Runs against the Precedent Lake.

### Epic 5: End-to-End Polish & The "Semantic Firewall"

- **Story 5.1: Regression Test Suite (The Bad Faith Dataset):** Automated test suite of 10 malicious contracts (e.g., Noise Image) ensuring REJECTED verdicts.
- **Story 5.2: Reputation Vector Updates:** Increment bad_faith_count in SQLite for users submitting incoherent contracts.

## 7. Checklist Results Report

- **Status:** Approved by PO Master Checklist.
- **Key Decision:** Moved PCA/Vector Reduction to Backend (Story 1.3).
- **Key Fix:** Added Story 4.0 to solve "Empty Lake" problem.
- **Tech Stack Final:** Python (FastAPI/LangChain), Next.js (React/TS), ChromaDB, SQLite, Docker.