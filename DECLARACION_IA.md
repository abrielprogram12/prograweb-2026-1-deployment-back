# Declaración de uso de IA Generativa (BORRADOR — completar con el grupo)

## Herramientas y modelos
| Herramienta | Modelo | Tareas |
|---|---|---|
| Claude Code (Anthropic) | Claude Sonnet 5.5 | Revisión del backend contra la rúbrica; asociaciones Sequelize (`models/relaciones.js`) y `include` en repositorios; desactivar caché HTTP; actualizar README/CLAUDE.md; prueba local contra Postgres; SQL de llaves foráneas |
| _(completar: otras herramientas que hayan usado, p. ej. para el front)_ | | |

## Qué hicimos nosotros
_(completar: decisiones de diseño, pruebas en Neon/Vercel, despliegue, revisión del código generado)_

## Conclusiones
**Positivo:** detectó que las relaciones se resolvían a mano y no con asociaciones; acelera la revisión contra la rúbrica; encontró credenciales escritas en el código.
**Negativo / riesgos:** hay que revisar y probar todo lo que genera; no pudo verificar la BD en la nube (sin acceso) y sus conclusiones sobre ella son inferencias; puede proponer cambios que afecten el despliegue si no se leen con cuidado.
_(completar con la opinión del grupo)_
