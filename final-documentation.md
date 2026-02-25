# Capstone Project: Multi-Stage AI Workflow
## Automated Component Documentation & Testing

**1. Objective & Scenario**
- **Problem Statement:** In frontend development, writing Storybook components and test files (React Testing Library) is a slow, manual process prone to human error and inconsistency, often taking 45-60 minutes per component.
- **Solution:** A 3-stage AI workflow that takes a React component, generates a structured JSON schema of its API (Chat AI), automatically writes Storybook stories and test suites (IDE AI), and audits the results for accessibility compliance (Chat/CLI AI). This reduces the process to 10-15 minutes and ensures higher consistency.

**2. Workflow Diagram**
*(Mermaid representation)*
```mermaid
flowchart TD
    A[Start: React Component Code .jsx] --> B[STAGE 1: CHAT AI<br/>ChatGPT/Claude]
    B -->|Analyze API & Extract Props| C[Structured JSON Schema]
    C -->|Manual Handoff: Paste as Comment| D[STAGE 2: IDE AI<br/>GitHub Copilot/Cursor]
    D -->|Generate Stories & Tests| E[ComponentName.stories.jsx<br/>ComponentName.test.jsx]
    E -->|Manual Handoff: Paste Files| F[STAGE 3: CHAT AI<br/>ChatGPT/Claude]
    F -->|Audit for Accessibility| G[Accessibility Audit Report &<br/>Fix Checklist]
    G --> H[End: Documented & Tested Component]
```

**3. Step-by-Step Instructions & Final Prompts**

**Stage 1: Component Analysis (Chat AI)**
- **Tool Used:** ChatGPT (Web Interface)
- **Action:** Paste the React component code inside the prompt to extract a strictly structured API schema.
- **Prompt Used:** 
  > "You are a frontend developer analyzing a React component for documentation purposes. Analyze this React component and extract its API structure: [PASTE COMPONENT CODE]. Generate a JSON schema with 'componentName', 'description', 'props', 'useCases', and 'accessibilityConcerns'. Include at least 5 realistic use cases. Output only valid JSON."

**Stage 2: Code Generation (IDE AI)**
- **Tool Used:** GitHub Copilot in VS Code
- **Action:** Paste the JSON schema generated from Stage 1 as a comment at the top of two new files (`.stories.jsx` and `.test.jsx`), prompting the IDE's AI engine to generate the code.
- **Prompt Used (for stories):**
  > "Generate Storybook stories based on this component API schema: [PASTE JSON SCHEMA]. Generate a story for each use case in the JSON schema. Story names should match the scenario descriptions."
- **Prompt Used (for tests):**
  > "Generate React Testing Library tests based on this component API schema: [PASTE JSON SCHEMA]. Generate tests for: Rendering with default props, Each required prop validation, Each use case scenario from the JSON, Accessibility concerns from the JSON (keyboard nav, ARIA attributes), Edge cases (null values, empty strings, etc.)."

**Stage 3: Accessibility Audit (Chat / CLI AI)**
- **Tool Used:** ChatGPT (Code Interpreter)
- **Action:** Feed the newly generated files (along with the original component code) back into a Chat AI to identify any overlooked accessibility/testing compliance issues.
- **Prompt 3A Used:**
  > "You are a frontend accessibility specialist auditing React component documentation. Review these generated files for accessibility compliance: [PASTE STORIES, TESTS, AND COMPONENT CONTENT]. Generate an accessibility audit report covering Missing ARIA Attributes, Keyboard Navigation Gaps, Color Contrast Issues, Focus Management, and Screen Reader Compatibility. Format as: Critical Issues, Warnings, Recommendations, Test Coverage Gaps."
- **Prompt 3B Used:**
  > "Based on the audit report, generate a checklist of fixes I need to make format as a markdown checklist prioritizing by severity."

**4. Final Deliverable: Proof of Execution**

### Stage 1: Component Analysis & Initial Prompts
![UserCard Component](./asserts/UserCard.png)
![UserCard Component Copy](./asserts/UserCard%20copy.png)

### Stage 2: Code Generation (IDE AI)
![UserCard Story Generation](./asserts/UserCarD.stories.png)
![UserCard Test Generation](./asserts/UserCardTest.png)

### Stage 3: Accessibility Audit
![Audit Report](./asserts/Audit-report.png)
![Audit Report Copy](./asserts/audit-report%20copy.png)
![Fix Checklist](./asserts/fix-checklist.png)

### Additional Verification
![Process Screenshot](./asserts/Screenshot%202026-02-25%20at%2011.38.26.png)
