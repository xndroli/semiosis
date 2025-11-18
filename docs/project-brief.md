# Project Brief: Natural Language Virtual Machine (NLVM)
Date: November 18, 2025 Author: xndroli Status: Final

## 1. Executive Summary
The Natural Language Virtual Machine (NLVM) is a Layer-1 protocol designed to bridge the "Semantic Gap" in blockchain technology. Unlike traditional chains that rely on rigid, binary logic ("Code is Law"), the NLVM introduces a "Subjective State Machine" where Natural Language is the executable code and consensus is reached on meaning via AI vector triangulation. This project aims to build a functional MVP demonstrating "Proof of Coherence," allowing smart contracts to execute based on qualitative intent (e.g., "Is this logo funny?") rather than just quantitative triggers.

## 2. Problem Statement
- **The "Semantic Barrier"**: Current blockchains are mathematically perfect but semantically blind. They cannot understand intent, context, or nuance.
- **Rigidity**: Smart contracts cannot handle subjective agreements (e.g., "fair use," "high quality," "hate speech") without centralized oracles.
- **Vulnerability**: Hacks often exploit the "letter of the law" (code bugs) while violating the "spirit of the law" (obvious theft).
- **Adoption Ceiling**: Mainstream commerce relies on flexible legal contracts, not rigid boolean logic. The current "trustless" paradigm is alienating to users who need "truthful" resolution.

## 3. Proposed Solution
We propose the Natural Language Virtual Machine (NLVM), a blockchain where the "opcode" is a semantic primitive (DEFINE, JUDGE) processed by a decentralized swarm of LLMs.

- **Proof of Coherence (PoC)**: A consensus mechanism where nodes output vector embeddings. Validity is determined by mathematical clustering (coherence) rather than arbitrary hashing.
- **Cognitive Gas ($COG)**: A dual-token economy where users pay for "inference cycles" (reasoning depth) rather than just storage.
- **Semantic Slashing**: Nodes that "hallucinate" or deviate significantly from the consensus centroid are mathematically identified and penalized.

## 4. Target Users
### Primary (MVP): Gig Economy Platforms & Freelancers
**Needs**: Escrow systems that can judge quality of work without human arbitrage.

### Secondary: Decentralized Autonomous Organizations (DAOs)
**Needs**: Governance based on qualitative outcomes ("Did this proposal actually help?") rather than token-weighting.

### Tertiary: Decentralized Insurance Protocols
**Needs**: Rapid claim processing based on natural language reports and image evidence.

## 5. Goals & Success Metrics
### Business Objectives
- Validate the "Proof of Coherence" mathematical model (distinguish between valid subjective variation and hallucination).
- Demonstrate a "Lazy AI" attack vector and its successful mitigation via Canary Prompts.

### User Success Metrics
- **Coherence Score**: The system must consistently achieve >85% vector overlap on clear subjective tasks.
- **Resolution Time**: Subjective disputes resolved in <1 minute (vs. weeks for human arbitration).

### KPIs
- Pass rate of "Subjective Escrow" test cases.
- Accuracy of outlier detection (Slashing the "Cake Recipe" node).

## 6. MVP Scope
**Theme**: "The Subjective Escrow" (Alice & Bob Logo Scenario).

### In Scope (Must Have)
#### Core Consensus Engine (Python)
- Implementation of Vector Triangulation logic using SentenceTransformers.
- Integration of the GENESIS_PROMPT (Tier 0 Axioms).
- Slashing logic based on Cosine Similarity thresholds.

#### The Semantic Wallet (React Frontend)
- Interface for inputting Natural Language contracts.
- Real-time "Vector Radar" visualization of node consensus.
- "Sign Intent" workflow replacing traditional transaction signing.

#### Testnet Simulation
- 5-Node simulation (4 honest, 1 malicious/hallucinating).
- Execution of the "Logo Design" contract scenario.

### Out of Scope (Phase 2)
- Full Layer-1 P2P networking (nodes will be simulated locally for MVP).
- Real-fiat on-ramps for $COG.
- The full "Constitutional DAO" voting interface (governance simulation logic will be implemented, but full voting UI is Phase 2).

## 7. Post-MVP Vision
- **Phase 2: The Constitutional DAO** – implementing "Governance by Simulation" where law updates are backtested against historical cases.
- **Phase 3: Mainnet Launch** – Decentralized node operators staking $NLVM to run inference.
- **Long-term**: A global "Supreme Court of Oracles" for edge cases that fail AI consensus.

## 8. Technical Considerations
- **Backend/Consensus**: Python (FastAPI, NumPy, Scikit-learn, PyTorch) for vector math and model handling.
- **Frontend**: Next.js, TypeScript, Tailwind CSS, Lucide-React.
- **Models**: Sentence-Transformers (all-MiniLM-L6-v2 for MVP speed).
- **Data Storage**: ChromaDB (Vector Store) for the "Precedent Lake" and SQLite for user state.

## 9. Risks & Assumptions
- **Risk**: "Model Collapse" or bias where the swarm converges on a harmful but popular answer.
  - **Mitigation**: Constitutional Root Prompts acting as "Guardrails."
- **Risk**: Computational cost of running LLMs on every node.
- **Assumption**: Inference costs will continue to drop (Moore's Law for AI).
- **Assumption**: Vector embeddings are deterministic enough across different hardware to reach consensus (requires quantization standardization).