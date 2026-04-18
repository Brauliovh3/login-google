---
description: Flujo de Git Flow para implementar login con Google
---

# Flujo de Git Flow: Feature Login con Google

Este workflow describe el proceso completo para implementar la funcionalidad de login con Google siguiendo Git Flow.

## Paso 1: Crear la rama de feature

El desarrollador crea una rama de feature específica para esta tarea:

```bash
git checkout -b feat/login-google
```

El trabajo queda completamente aislado de la rama `develop`.

## Paso 2: Commits y push

Tras implementar la funcionalidad con commits técnicos, el desarrollador sube la rama al remoto:

```bash
git add .
git commit -m "feat: implementar login con Google OAuth"
git push origin feat/login-google
```

### Ejemplo de commits:

1. `feat: agregar configuración de Google OAuth`
2. `feat: crear componente de login con Google`
3. `feat: integrar autenticación en página principal`

## Paso 3: Pull Request

Desde GitHub, se crea un Pull Request solicitando la integración de `feat/login-google` a la rama `develop`, iniciando el proceso de code review.

### Título del PR:
```
feat: Implementar login con Google
```

### Descripción del PR:
```
## Cambios
- Implementar autenticación con Google OAuth
- Crear componente de login con Google
- Integrar autenticación en página principal
- Configurar variables de entorno

## Testing
- [x] Login funcional con cuenta de Google
- [x] Logout funcional
- [x] Manejo de errores de autenticación

## Checklist
- [x] Código sigue las convenciones del proyecto
- [x] No hay errores de linting
- [x] Funcionalidad probada manualmente
```

## Paso 4: Code Review

El equipo revisa el código, solicita cambios si es necesario, y finalmente aprueba el PR.

## Paso 5: Integración a develop

Una vez aprobado, el PR se mergea a la rama `develop`:

```bash
git checkout develop
git pull origin develop
git branch -d feat/login-google
```

## Paso 6: Release (opcional)

Cuando esté listo para producción, se crea un release desde `develop` a `main`:

```bash
git checkout develop
git checkout -b release/v1.0.0
# Testing final
git checkout main
git merge release/v1.0.0
git tag v1.0.0
git push origin main --tags
```
