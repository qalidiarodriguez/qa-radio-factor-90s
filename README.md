# QA — Radio Factor 90s
Evaluación QA (manual + Playwright) de la web app de radio Radio Factor 90s, sin modificar el producto. Proyecto de portafolio de QA Automation.
## Estructura
- `docs/` test plan, casos, ejecución, evidencias, hallazgos, cobertura, estrategia
- `tests/` suite Playwright (`radio-factor.spec.ts`) + `tests/harness/` validación del harness
- `evidence/` evidencia textual de automatización (capturas/video manuales quedan locales por privacidad)
- `reports/` reporte JSON y HTML de la última ejecución
## Ejecutar
```bash
npm install
npm test                      # URL por defecto (AI Studio, requiere login: BLOCKED esperado)
RADIO_URL=https://tu-dominio npm test   # cuando se publique sin muro de login
npx playwright show-report reports/html
```
## Estado (19 dic 2026)
TC-01..TC-05 manuales documentados (NEEDS REVIEW). AUTO-01..05 BLOCKED por login de Google/red del entorno, con evidencia. HARNESS-01 PASS.
