# 📻 QA Testing Project — Radio Factor 90s

Evaluación de calidad de una aplicación web de radio mediante pruebas manuales exploratorias y automatización con Playwright.

[![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![Testing](https://img.shields.io/badge/Testing-Manual%20%7C%20Automation-blue)](https://github.com/qalidiarodriguez/qa-radio-factor-90s)
[![Status](https://img.shields.io/badge/Project-Portfolio-purple)](https://github.com/qalidiarodriguez/qa-radio-factor-90s)

## 🎯 Sobre el proyecto

Este proyecto consiste en una evaluación QA independiente de Radio Factor 90s, una aplicación web de radio desarrollada por un tercero utilizando Google AI Studio.

El objetivo principal fue evaluar la experiencia de reproducción de audio, especialmente cuando el usuario interactúa con otras aplicaciones, minimiza el navegador o bloquea la pantalla de su dispositivo.

La evaluación se realizó sin modificar el producto original.

Responsabilidad: QA Engineer — Lidia Pamela Rodríguez Vigueras.

## 🔍 Alcance de las pruebas

Se evaluaron los siguientes comportamientos:

- Reproducción de audio en segundo plano.
- Continuidad de reproducción con la pantalla bloqueada.
- Interrupciones provocadas por otras aplicaciones.
- Comportamiento ante videos de YouTube.
- Controles multimedia del sistema operativo.
- Estado real del reproductor de audio en la aplicación web.

## 🧪 Estrategia de testing

El proyecto combina pruebas manuales y automatizadas, seleccionando cada técnica según el comportamiento que se necesita validar.

| Tipo de prueba | Herramienta / entorno | Objetivo |
|---|---|---|
| Exploratory Testing | Android 16 / Chrome | Evaluar comportamiento real de audio |
| Cross-device Testing | Android 16 / iPhone 16 | Comparar comportamiento entre dispositivos |
| UI Testing | Playwright / TypeScript | Validar elementos de interfaz |
| Audio State Validation | Playwright | Verificar estado real del elemento HTML audio |

### Pruebas manuales

Se realizaron pruebas exploratorias en Android y una prueba adicional en iPhone.

| ID | Escenario | Resultado |
|---|---|---|
| TC-01 | Reproducción en segundo plano (Android) | PASS |
| TC-02 | Interrupción por audio de WhatsApp | NEEDS REVIEW |
| TC-03 | Reproducción con pantalla bloqueada | PASS |
| TC-04 | Interacción con YouTube Shorts | FAIL |
| TC-05 | Controles multimedia de Android | PASS |
| IPHONE-01 | Segundo plano y controles multimedia | PASS |
| IPHONE-01 | Interacción con YouTube | FAIL |

Los resultados se interpretan respecto a los criterios de aceptación reportados por el desarrollador.

### Pruebas automatizadas

Se implementó una suite de pruebas utilizando:

- Playwright.
- TypeScript.
- Chromium.
- Assertions explícitas.
- Capturas de pantalla.
- Trace en caso de fallo.
- Reportes JSON y HTML.

Se contemplaron cinco escenarios:

1. Carga de la aplicación.
2. Visibilidad del reproductor.
3. Reproducción de audio.
4. Pausa de audio.
5. Ausencia de errores visibles o de consola.

Limitación encontrada: la URL de Google AI Studio requiere autenticación de Google y el entorno de ejecución presentó un error de conexión mediante proxy (`ERR_TUNNEL_CONNECTION_FAILED`).

Por este motivo, las pruebas AUTO-01 a AUTO-05 quedaron en estado BLOCKED. No se reportan como pruebas exitosas de la aplicación.

Se desarrolló adicionalmente HARNESS-01, una validación en una página local para comprobar la lectura del estado real de un elemento HTML `<audio>`, que obtuvo PASS. Esta prueba valida el mecanismo de verificación, no la aplicación original.

## 📊 Resultados y hallazgos

Los resultados permitieron identificar:

- La reproducción en segundo plano funciona en los dispositivos evaluados.
- Los controles multimedia del sistema operativo están disponibles.
- La reproducción se corta al ver videos de YouTube y no se reanuda automáticamente; en Android tarda un poco en cortarse.
- El comportamiento de las interrupciones de audio requiere pruebas adicionales.
- La cobertura todavía necesita ampliarse a diferentes dispositivos, condiciones de red y tiempos de reproducción.

La evaluación permitió identificar diferencias entre el comportamiento esperado y el observado, además de documentar limitaciones técnicas que afectan la automatización.

## 📁 Estructura del proyecto

```
qa-radio-factor-90s/
│
├── docs/
│   ├── test-plan.md
│   ├── test-cases.md
│   ├── test-execution-report.md
│   ├── automation-strategy.md
│   ├── coverage-analysis.md
│   ├── initial-findings.md
│   ├── evidence-register.md
│   └── iphone-test-2026-12-25.md
│
├── tests/
│   ├── harness/
│   └── radio-factor.spec.ts
│
├── evidence/
│
├── reports/
│   └── playwright-results.json
│
├── playwright.config.ts
├── package.json
└── README.md
```

## ⚙️ Cómo ejecutar las pruebas

Requisitos previos:

- Node.js.
- npm.
- Acceso a la aplicación bajo prueba.

1. Clonar el repositorio

```bash
git clone https://github.com/qalidiarodriguez/qa-radio-factor-90s.git
cd qa-radio-factor-90s
```

2. Instalar dependencias

```bash
npm install
```

3. Ejecutar pruebas

```bash
npm test
```

Para utilizar otra URL:

```bash
RADIO_URL=https://tu-dominio.com npm test
```

La URL alternativa debe permitir el acceso sin un muro de autenticación incompatible con el entorno de ejecución.

4. Consultar el reporte HTML

```bash
npx playwright show-report reports/html
```

## 📚 Documentación

La documentación detallada del proceso está disponible en [`docs/`](docs/):

- Plan de pruebas.
- Casos de prueba.
- Reporte de ejecución.
- Estrategia de automatización.
- Análisis de cobertura.
- Registro de evidencias.
- Pruebas adicionales en iPhone.

## 💡 Aprendizajes y enfoque QA

Este proyecto demuestra la importancia de:

- Elegir la técnica de testing adecuada según el comportamiento evaluado.
- Diferenciar los resultados PASS, FAIL, BLOCKED y NEEDS REVIEW.
- Validar estados reales del sistema, no solamente elementos visuales.
- Documentar evidencias y limitaciones de forma transparente.
- Identificar brechas de cobertura y proponer escenarios adicionales.

Un resultado BLOCKED también es información valiosa para QA: permite identificar obstáculos del entorno sin confundirlos con defectos del producto.

---

Proyecto desarrollado como parte de mi portafolio profesional de QA Engineering.

[GitHub Profile](https://github.com/qalidiarodriguez) · [Repositorio del proyecto](https://github.com/qalidiarodriguez/qa-radio-factor-90s)
