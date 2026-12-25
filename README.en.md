# QA Testing Project — Radio Factor 90s

![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33?logo=playwright&logoColor=white)
![Testing](https://img.shields.io/badge/Testing-Manual%20%7C%20Automation-6C63FF)
![Project](https://img.shields.io/badge/QA-Portfolio-8A63D2)

## Overview

QA evaluation of Radio Factor 90s, a web-based radio application. This project combines exploratory testing on physical mobile devices with an automation approach using Playwright and TypeScript.

The main objective was to evaluate the listening experience when users:

- Move the browser to the background.
- Lock the device screen.
- Use media controls.
- Play audio or video from another application.

Testing was performed without modifying the application under test.

## My role

QA Engineer — Lidia Pamela Rodríguez Vigueras

I planned and documented the testing process, designed test scenarios, executed manual tests on Android and iPhone, analyzed the results, and developed a Playwright test suite to evaluate the web player.

## Testing approach

| Area | Approach | Focus |
|---|---|---|
| Functional and exploratory testing | Manual | Playback, background behavior, screen lock and audio interruptions |
| Mobile compatibility | Physical devices | Android and iPhone listening experience |
| Web automation | Playwright + TypeScript | Application loading, player controls and audio element state |
| Test harness validation | Playwright | Verify that the automation can read the real HTML audio element state |

## Execution summary

### Manual testing

| Scenario | Android | iPhone |
|---|---|---|
| Radio continues playing in the background | PASS | PASS |
| Media controls are available | PASS | PASS |
| Audio behavior during another app's playback | FAIL* | FAIL* |
| WhatsApp audio interruption | NEEDS REVIEW | — |

\* When a YouTube video was played, the radio stopped and did not resume automatically. On Android it took a little while to cut out; on iPhone it stopped when the video opened.

Android note: The WhatsApp audio scenario needs further review because the available evidence was not sufficient to confirm the expected behavior.

iPhone note: The iPhone test was performed on an iPhone 16 using Chrome on December 25, 2026. The test execution and evidence are documented separately.

### Automation status

| Item | Result | Notes |
|---|---|---|
| AUTO-01 to AUTO-05 | BLOCKED | The test environment could not complete access to the application. The browser encountered a network tunnel error, and the application URL redirected to Google login. |
| HARNESS-01 | PASS | The local test harness successfully read the actual HTML `<audio>` element state. This validates the harness, not the application itself. |

The automated application scenarios are not reported as passed. They remain blocked by the access and environment limitations documented in the test report.

## Key findings

1. Background playback worked on the tested Android and iPhone devices.
2. Media controls were available while the radio was playing in the background.
3. YouTube interrupted radio playback on both devices, and the radio did not resume automatically when the video was paused.
4. The WhatsApp audio interaction on Android requires additional evidence and another execution.
5. Browser automation could not reach the application reliably because of the login redirect and network restrictions. The local harness was validated independently.

## Project structure

```
.
├── docs/
│   ├── automation-strategy.md
│   ├── coverage-analysis.md
│   ├── evidence-register.md
│   ├── informe-para-jano.md
│   ├── initial-findings.md
│   ├── iphone-test-2026-12-25.md
│   ├── test-cases.md
│   ├── test-execution-report.md
│   └── test-plan.md
├── evidence/
│   └── auto-bloqueo-login-302.txt
├── reports/
│   └── playwright-results.json
├── tests/
│   ├── harness/
│   └── radio-factor.spec.ts
├── package.json
├── playwright.config.ts
└── README.md
```

Private manual recordings and screenshots are not included in the repository.

## Run the automation suite

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/qalidiarodriguez/qa-radio-factor-90s.git
cd qa-radio-factor-90s
npm install
```

### Execute tests

```bash
npm test
```

The default application URL currently redirects to Google login in the tested environment, so application tests may remain blocked.

To run against an accessible deployment, provide its URL:

macOS / Linux

```bash
RADIO_URL=https://your-domain.com npm test
```

PowerShell

```powershell
$env:RADIO_URL="https://your-domain.com"
npm test
```

### View the HTML report

```bash
npx playwright show-report reports/html
```

## Documentation

The `docs/` directory contains the detailed QA artifacts:

- [Test plan](docs/test-plan.md)
- [Test cases](docs/test-cases.md)
- [Test execution report](docs/test-execution-report.md)
- [Automation strategy](docs/automation-strategy.md)
- [Coverage analysis](docs/coverage-analysis.md)
- [Evidence register](docs/evidence-register.md)
- [Initial findings](docs/initial-findings.md)
- [iPhone test — December 25, 2026](docs/iphone-test-2026-12-25.md)

## What this project demonstrates

- Translating product expectations into test scenarios.
- Exploratory and functional testing on real mobile devices.
- Documenting test evidence, limitations and results transparently.
- Using Playwright and TypeScript to inspect web application behavior.
- Validating the automation harness separately from the application under test.
- Identifying where physical-device testing is necessary and browser automation is not sufficient.

---

Project type: QA portfolio project  
Testing: Manual + Automation  
Automation tool: Playwright  
Language: TypeScript
