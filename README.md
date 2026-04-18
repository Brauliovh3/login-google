# Login con Google

Aplicación web de ejemplo que implementa autenticación con Google OAuth utilizando Next.js, TypeScript y TailwindCSS.

## Características

- ✅ Autenticación con Google OAuth
- ✅ Interfaz moderna con TailwindCSS
- ✅ Next.js 14 con App Router
- ✅ TypeScript
- ✅ Diseño responsive

## Requisitos previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (v18 o superior)
- [npm](https://www.npmjs.com/) (viene con Node.js)

## Configuración de Google OAuth

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita la API de Google+:
   - Ve a "APIs & Services" > "Library"
   - Busca "Google+ API" y habilítala
4. Crea credenciales OAuth 2.0:
   - Ve a "APIs & Services" > "Credentials"
   - Haz clic en "Create Credentials" > "OAuth client ID"
   - Selecciona "Web application"
   - Agrega los siguientes URIs autorizados:
     - `http://localhost:3000`
   - Copia el **Client ID** y el **Client Secret**

## Instalación

1. Clona el repositorio:
```bash
git clone <tu-repositorio>
cd Login-con-Google
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
```bash
cp .env.example .env.local
```

4. Edita `.env.local` y agrega tus credenciales de Google:
```env
NEXT_PUBLIC_GOOGLE_CLIENT_ID=tu_google_client_id_aqui
GOOGLE_CLIENT_SECRET=tu_google_client_secret_aqui
NEXT_PUBLIC_GOOGLE_REDIRECT_URI=http://localhost:3000
```

## Ejecución

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

## Flujo de Git Flow

Este proyecto sigue el flujo de Git Flow para el desarrollo de features:

### Paso 1: Crear la rama
```bash
git checkout -b feat/login-google
```

### Paso 2: Commits y push
```bash
git add .
git commit -m "feat: implementar login con Google"
git push origin feat/login-google
```

### Paso 3: Pull Request
Desde GitHub, crea un Pull Request solicitando la integración de `feat/login-google` a la rama `develop`.

## Estructura del proyecto

```
Login-con-Google/
├── app/
│   ├── layout.tsx          # Layout principal de la aplicación
│   ├── page.tsx            # Página de inicio con login
│   └── globals.css         # Estilos globales
├── .env.example            # Ejemplo de variables de entorno
├── .gitignore              # Archivos ignorados por Git
├── package.json            # Dependencias del proyecto
├── tsconfig.json           # Configuración de TypeScript
├── tailwind.config.ts      # Configuración de TailwindCSS
├── next.config.js          # Configuración de Next.js
└── README.md               # Este archivo
```

## Tecnologías utilizadas

- **Next.js 14** - Framework de React
- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **TailwindCSS** - Framework de CSS
- **@react-oauth/google** - Biblioteca para Google OAuth

## Licencia

Este proyecto es de uso educativo.
