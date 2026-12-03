# FunnelMetrics

Motor TypeScript para modelar embudos comerciales y métricas de adquisición.

## Problema

Antes de lanzar una campaña conviene entender cómo las tasas de conversión cambian ventas, CAC, ingresos y ROAS.

## Implementación

- `src/index.ts`: función pura `calculateFunnel`.
- `tests/funnel.test.js`: prueba del flujo comercial.
- Salida con tipos declarados y validación de valores negativos.
- Sin interfaz web ni dependencia de API externa.

## Uso

```bash
npm install
npm run build
npm test
```

## Stack

TypeScript, Node.js y Node Test Runner.

> Las métricas son escenarios. La atribución real requiere datos de CRM y analítica.