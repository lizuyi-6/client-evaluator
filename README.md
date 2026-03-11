# Client Evaluator

AI-driven project requirements analysis and intelligent quoting tool for digital agencies.

---

## Overview

Client Evaluator automates the process of analyzing client requirements, estimating project scope, and generating professional quotes. Built for agencies that need to quickly assess project feasibility and provide accurate pricing estimates.

| Feature | Description |
|---------|-------------|
| Requirement Analysis | Automatically identifies project type and extracts key functional requirements |
| Smart Estimation | Calculates estimated hours and price ranges based on historical project data |
| Question Generation | Produces clarification questions to refine the assessment |
| Feishu Integration | Seamlessly stores evaluations in Bitable for team collaboration |

---

## Quick Start

### Prerequisites

- Node.js >= 16.0.0
- npm or yarn

### Installation

```bash
cd projects/client-evaluator
npm install
```

### Basic Usage

```bash
# Method 1: Command line arguments
node src/evaluator.js "Client Name" "Project description text"

# Method 2: Read from file
node src/evaluator.js "Client Name" ./requirements.txt

# Method 3: Interactive mode
npm run interactive

# Method 4: Run test examples
npm test
```

### Example

```bash
node src/evaluator.js "ABC Technology" \
  "We need a corporate website with product showcase, news updates, and contact form. Modern and minimalist style preferred."
```

---

## Architecture

```mermaid
flowchart TB
    A[Client Input] --> B{Input Type}
    B -->|Text| C[Direct Parse]
    B -->|File| D[File Reader]
    B -->|Interactive| E[Guided Input]
    
    C --> F[RequirementParser]
    D --> F
    E --> F
    
    F --> G[Project Type Detection]
    G --> H[Feature Extraction]
    H --> I[Question Generation]
    
    I --> J[PriceCalculator]
    J --> K[Hour Estimation]
    K --> L[Quote Calculation]
    
    L --> M[Report Generation]
    M --> N{Save to Feishu?}
    N -->|Yes| O[Bitable Storage]
    N -->|No| P[Local Save]
    
    O --> Q[Complete]
    P --> Q
```

### Core Components

```mermaid
graph LR
    subgraph Input
        A1[CLI Arguments]
        A2[File Input]
        A3[Interactive Mode]
    end
    
    subgraph Core
        B1[RequirementParser]
        B2[PriceCalculator]
        B3[ClientEvaluator]
    end
    
    subgraph Data
        C1[Project History]
        C2[Configuration]
        C3[Report Storage]
    end
    
    subgraph Integration
        D1[Feishu Bitable]
        D2[Local Filesystem]
    end
    
    A1 --> B3
    A2 --> B3
    A3 --> B3
    
    B3 --> B1
    B3 --> B2
    
    B1 --> C1
    B2 --> C1
    B3 --> C2
    B3 --> C3
    
    C3 --> D2
    B3 --> D1
```

---

## Supported Project Types

| Type | Base Hours | Hourly Rate Range |
|------|-----------|-------------------|
| Website Development | 80h | CNY 150-250 |
| Mini Program | 100h | CNY 200-350 |
| Brand Design | 60h | CNY 120-200 |
| 3D Visualization | 120h | CNY 180-300 |
| App Development | 300h | CNY 250-400 |
| H5 Marketing Page | 30h | CNY 150-250 |
| AI Application | 150h | CNY 200-400 |

---

## Configuration

### Feishu Bitable Setup

| Setting | Value |
|---------|-------|
| Table Name | Client Requirements Database |
| Token | `BKgDbgHcTahR1YsxC6xcW4fongh` |
| URL | [Open Bitable](https://tcnii2lehoms.feishu.cn/base/BKgDbgHcTahR1YsxC6xcW4fongh) |

### Data Schema

| Field | Type | Description |
|-------|------|-------------|
| Client Name | Text | Company or individual name |
| Requirements | Text | Original requirement description |
| Project Type | Single Select | Website/Mini Program/Brand Design/3D/App/Other |
| Estimated Hours | Number | Estimated development/design hours |
| Quote Range | Text | Reference price range |
| Status | Single Select | Pending/Evaluating/Quoted/Closed/Lost |

### Environment Variables

```bash
# Create .env file
cp .env.example .env

# Edit .env
FEISHU_ACCESS_TOKEN=your_access_token_here
```

---

## API Reference

### RequirementParser

```javascript
const { RequirementParser } = require('./src/evaluator');
const parser = new RequirementParser();

// Detect project type
const type = parser.detectType('Need a mini program store');
// Returns: 'Mini Program'

// Extract features
const features = parser.extractFeatures('Need login, payment, order management');
// Returns: ['User System', 'Payment', 'Content Management']

// Generate questions
const questions = parser.generateQuestions('Mini Program', ['Payment']);
// Returns: ['Which payment methods to support?', ...]
```

### PriceCalculator

```javascript
const { PriceCalculator } = require('./src/evaluator');
const calc = new PriceCalculator();

const result = calc.calculate('Mini Program', ['Payment', 'User System']);
// Returns: { 
//   estimatedHours: 120, 
//   priceRange: '30000-50000',
//   referenceProject: {...} 
// }
```

### ClientEvaluator

```javascript
const { ClientEvaluator } = require('./src/evaluator');
const evaluator = new ClientEvaluator();

// Single evaluation
const report = await evaluator.evaluate('Client Name', 'Requirements description');

// Batch evaluation
const reports = await evaluator.batchEvaluate([
  { clientName: 'Client A', description: '...' },
  { clientName: 'Client B', description: '...' }
]);
```

---

## Example Output

```
========================================
         Client Requirements Report
========================================

Basic Information
  Client: ABC Technology
  Evaluated: 2026/3/11 16:20:00
  Status: Pending

Project Analysis
  Type: Website Development
  
  Key Features:
    - Content Management
    - Search Functionality
    - Analytics

Estimation
  Estimated Hours: 92 hours
  Quote Range: CNY 18,000 - 30,000

Clarification Questions
  1. What is the expected delivery timeline?
  2. Are there reference sites or competitors?
  3. Is a CMS backend required?
  4. Is SEO optimization needed?

Reference
  Matched Project: Corporate Website + Responsive Design
  Base Quote: CNY 15,000 - 25,000

========================================
```

---

## Project Structure

```
client-evaluator/
├── src/
│   └── evaluator.js          # Core evaluation engine
├── test/
│   ├── test-cases.json       # Test cases
│   └── examples/             # Sample requirements
├── reports/                  # Generated reports (auto-created)
├── docs/                     # Documentation and assets
├── package.json
├── .env.example
└── README.md
```

---

## Roadmap

- [ ] Integrate AI APIs (OpenAI/GLM) for smarter requirement parsing
- [ ] Import historical projects from Feishu for better matching
- [ ] Add more project types and feature keywords
- [ ] Export PDF format for formal quotes
- [ ] Web interface for online evaluation

---

## License

MIT

---

Built by [Visularity](https://visularity.cn)
