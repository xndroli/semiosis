# NLVM Semantic Wallet UI/UX Specification

## 1. Introduction

This document defines the user experience goals, information architecture, user flows, and visual design specifications for the NLVM Semantic Wallet. It serves as the foundation for visual design and frontend development, ensuring a cohesive, high-stakes "Cyberpunk Jurist" experience that bridges the gap between abstract human intent and concrete machine consensus.

## 2. Overall UX Goals & Principles

### Target User Personas

-   **The Gig Professional (Alice):** Wants to escrow funds for creative work but fears being scammed by "technicalities." Needs assurance that the "spirit" of her contract is understood.
-   **The Skeptic (Auditor):** Doesn't trust AI. Needs to see the "brain" behind the decision. Clicks every node to verify reasoning.
-   **The Protocol Tourist:** Here for the "cool tech." Wants to play with the "Simulation Mode" to see if they can break the Constitution.

### Usability Goals

-   **Cognitive Bridge:** Users must intuitively understand that paying "Gas" buys "Thinking Time," not just storage space.
-   **Trust via Visibility:** The "Black Box" of AI must be broken. Users must see consensus happening, not just receive a result.
-   **Safety First:** Users should never accidentally draft an ambiguous contract on Mainnet.
-   **Network Anxiety Management:** Users must always know the health of the connection to the Consensus Kernel (the "Neural Link").

### Design Principles

-   **"Cyberpunk Jurist":** The aesthetic is serious, high-contrast, and computational. Dark mode is mandatory. Serif fonts for Law (Human), Monospace for Code (Machine).
-   **Radical Transparency:** Nothing is hidden. If an AI node votes "No," the user can click that node and read exactly why.
-   **Live Consensus:** The interface feels alive. It breathes. Nodes move, think, and cluster in real-time via WebSockets. Static loading spinners are forbidden.

## 3. Information Architecture (IA)

### Site Map / Screen Inventory

```mermaid
graph TD
    A[Terminal Container] --> B[Header / Status Bar]
    A --> C[Split Pane Layout]
    
    B --> B1[Network Toggle: Mainnet/Sim]
    B --> B2[Neural Link Status]
    B --> B3[Wallet Connection]
    
    C --> D[Left: The Composer]
    D --> D1[SmartTextarea]
    D --> D2[Cognitive Gas Meter]
    D --> D3[Sign Intent Button]
    
    C --> E[Right: Consensus Engine]
    E --> E1[VectorScope Radar]
    E --> E2[System Log Ticker]
    E --> E3[Verdict Receipt]
    
    E1 --> F[Drill-Down Sidebar]
    F --> F1[Raw Reasoning JSON]
```

### Navigation Structure

-   **Single View Application:** The entire experience happens within the `TerminalLayout`. There are no page transitions, only state transitions.
-   **Toggle Navigation:** A prominent switch at the top controls the environment: [ 🔴 LIVE | 🟢 SIMULATION ].
-   **Drill-Down:** Clicking a node in the Radar opens a slide-over Inspector.

## 4. User Flows

### Flow 1: Drafting & Checking (The "Happy Path")

1.  **Entry:** User opens the wallet. Network defaults to "Simulation" for safety.
2.  **Drafting:** User types: "I want a funny logo..."
3.  **Intervention:** The word "funny" glows yellow (Client-side Regex). Tooltip appears: "Ambiguous. Suggest 'Satirical' or 'Whimsical'."
4.  **Refinement:** User updates text. `ComplexityGauge` updates to "Medium Cost."
5.  **Submission:** User clicks "Sign Intent."

### Flow 2: The Consensus Event (The "Wow" Moment)

1.  **Trigger:** Transaction submitted.
2.  **Visualization:**
    -   `VectorScope` activates. 5 dots appear in random "Thinking" positions.
    -   System Log streams: "Fact Extraction..." -> "Vectorizing...".
3.  **Convergence:** The dots animate towards the center (driven by WebSocket state updates).
    -   **Scenario A (Consensus):** All 5 dots cluster tightly (Green).
    -   **Scenario B (Slashing):** 4 dots cluster. 1 dot (Node E) drifts far right (Red).
4.  **Result:** `VerdictCard` prints the JSON receipt with a "SEALED" animation.

## 5. Component Library / Design System

### Design System Approach

Custom Tailwind CSS configuration implementing the "Cyberpunk Jurist" tokens. No heavy external UI kits; components are built from primitives to ensure the specific aesthetic.

### Core Components

#### TerminalLayout

-   **Purpose:** The main container.
-   **Styling:** Fixed width (`max-w-6xl`), centered. `bg-slate-950`. Border `border-slate-800`. Shadow `shadow-2xl`.
-   **Detail:** Top bar looks like a window header (Minimize/Close buttons are decorative status indicators).

#### NeuralLink (Status Indicator)

-   **Location:** Top right of Header.
-   **States:**
    -   **Connected:** Pulsing Green Dot (1s interval).
    -   **Inferencing:** Fast Strobing Purple (Processing data).
    -   **Reconnecting:** Blinking Yellow (Network slip).
    -   **Flatline:** Solid Red + "Kernel Unreachable" Toast.

#### SmartTextarea

-   **Purpose:** The input for Natural Language contracts.
-   **Features:**
    -   Client-side Regex highlighting for "Ambiguous Words."
-   **Typography:** `font-serif` (e.g., Merriweather), large size (`text-lg`).
-   **Caret color:** `caret-indigo-500`.

#### VectorScope (The Radar)

-   **Tech:** Recharts (`ScatterChart`) or VisX.
-   **Visuals:**
    -   **X/Y Axis:** Hidden or minimal grid lines.
    -   **Centroid:** A pulsating "Gravity Well" (SVG filter).
    -   **Nodes:** Animated dots. Green = Aligned, Red = Slashed.
-   **Interaction:** Hover for Node ID. Click for Inspector.

#### ComplexityGauge

-   **Purpose:** Visualizing Cognitive Gas cost.
-   **Visuals:** Segmented progress bar. Green (Low) -> Yellow (Med) -> Purple (High/Reasoning Heavy).

#### VerdictCard

-   **Purpose:** The final receipt.
-   **Typography:** Pure `font-mono`.
-   **Visuals:** Looks like a printed terminal log or a ticket. Dashed border.

## 6. Branding & Style Guide

### Visual Identity

"The Machine that Understands." Dark, precise, electric.

### Color Palette

| Color Type  | Hex Code              | Usage                                                 |
| :---------- | :-------------------- | :---------------------------------------------------- |
| Background  | `#020617` (Slate-950) | Main terminal background. Deepest void.               |
| Surface     | `#0F172A` (Slate-900)  | Input fields, panels.                                 |
| Primary     | `#6366F1` (Indigo-500) | Active states, AI "Thinking" indicators.              |
| Consensus   | `#10B981` (Emerald-500)| Valid verdicts, aligned nodes, safe zones.            |
| Divergence  | `#EF4444` (Red-500)    | Slashed nodes, error states, "Mainnet" warnings.      |
| Text Main   | `#E2E8F0` (Slate-200)  | Primary readability.                                  |
| Text Muted  | `#64748B` (Slate-500)  | Labels, metadata.                                     |

### Typography

-   **Prose (Human):** `Merriweather` or `Playfair Display`. Used for the Contract Input. Implies weight, history, law.
-   **Data (Machine):** `JetBrains Mono` or `Fira Code`. Used for JSON, Verdicts, Gas Meters. Implies precision, code, logic.

## 7. Accessibility Requirements

-   **Standard:** WCAG AA.
-   **Contrast:** Neon on black naturally has high contrast, but ensure text isn't too thin.
-   **Motion Sensitivity:** The `VectorScope` animation must respect `prefers-reduced-motion`. If set, nodes simply fade into their final position without the "drifting" animation.
-   **Screen Readers:**
    -   The `VectorScope` must have an `aria-live` region announcing the status ("Nodes converging... Consensus reached. Verdict: Approved").
    -   The `SmartTextarea` highlights must be announced ("Warning: 'Funny' is ambiguous").

## 8. Responsiveness Strategy

### Mobile (< 768px)

-   SplitPane stacks vertically.
-   `VectorScope` reduces height but remains interactive.
-   Inspector becomes a bottom-sheet modal instead of a sidebar.

### Desktop (> 768px)

-   Side-by-side layout.
-   Permanent "System Log" ticker.