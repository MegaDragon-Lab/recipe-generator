# 🍳 Generador de Recetas con IA (Groq)

Aplicación Next.js que genera recetas personalizadas usando IA de Groq según los ingredientes y utensilios que tengas disponibles.

## ✨ Características

- 🥘 Selección intuitiva de ingredientes con sugerencias
- 🍴 Elección de utensilios de cocina disponibles
- ⏱️ Control de tiempo y dificultad
- 🤖 Generación de recetas con IA usando Groq (modelo LLaMA 3.3 70B)
- 📱 Diseño responsive y moderno
- ⚡ Despliegue fácil en Vercel

## 🚀 Despliegue en Vercel

### Opción 1: Despliegue con CLI de Vercel

1. **Instala Vercel CLI** (si no lo tienes):
```bash
npm install -g vercel
```

2. **Clona o descarga este proyecto**

3. **Desde la raíz del proyecto, ejecuta**:
```bash
vercel
```

4. **Configura las variables de entorno**:

Durante el despliegue o después en el dashboard de Vercel, configura:

- `GROQ_API_KEY`: Tu API key de Groq (obtenerla en https://console.groq.com)
- `GROQ_API_URL`: `https://api.groq.com/openai/v1/chat/completions` (opcional, ya está hardcodeado)

5. **Para configurar variables de entorno después del despliegue**:
```bash
vercel env add GROQ_API_KEY
```

### Opción 2: Despliegue desde GitHub

1. **Sube el proyecto a GitHub**

2. **Ve a [Vercel](https://vercel.com) y haz login**

3. **Clic en "Add New Project"**

4. **Importa tu repositorio de GitHub**

5. **Configura las variables de entorno**:
   - Click en "Environment Variables"
   - Añade `GROQ_API_KEY` con tu API key de Groq

6. **Haz clic en "Deploy"**

### Opción 3: Deploy directo desde el código

Puedes usar este botón (necesitas configurar las variables de entorno después):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/tu-usuario/recipe-generator-groq)

## 🔑 Obtener API Key de Groq

1. Ve a [Groq Console](https://console.groq.com)
2. Crea una cuenta o inicia sesión
3. Ve a la sección "API Keys"
4. Crea una nueva API key
5. Copia la key y configúrala en Vercel

## 🛠️ Desarrollo Local

1. **Instala las dependencias**:
```bash
npm install
```

2. **Crea un archivo `.env.local`** en la raíz del proyecto:
```env
GROQ_API_KEY=tu_api_key_aqui
```

3. **Ejecuta el servidor de desarrollo**:
```bash
npm run dev
```

4. **Abre tu navegador** en [http://localhost:3000](http://localhost:3000)

## 📦 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## 🏗️ Tecnologías Utilizadas

- **Next.js 14** - Framework de React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **Groq SDK** - Cliente para la API de Groq
- **LLaMA 3.3 70B** - Modelo de IA de Groq

## 📁 Estructura del Proyecto

```
recipe-generator-groq/
├── app/
│   ├── api/
│   │   └── generate-recipe/
│   │       └── route.ts          # API endpoint para generar recetas
│   ├── globals.css               # Estilos globales
│   ├── layout.tsx                # Layout principal
│   └── page.tsx                  # Página principal
├── public/                       # Archivos estáticos
├── .env.example                  # Ejemplo de variables de entorno
├── .gitignore
├── next.config.js
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## 🔧 Configuración de Variables de Entorno en Vercel

### Desde el Dashboard de Vercel:

1. Ve a tu proyecto en Vercel
2. Click en "Settings"
3. Click en "Environment Variables"
4. Añade las siguientes variables:

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `GROQ_API_KEY` | `gsk_...` | Tu API key de Groq |

### Desde la CLI de Vercel:

```bash
# Para producción
vercel env add GROQ_API_KEY production

# Para preview
vercel env add GROQ_API_KEY preview

# Para desarrollo
vercel env add GROQ_API_KEY development
```

## 🎨 Características de la UI

- Selector de ingredientes con autocompletado
- Grid de utensilios con iconos visuales
- Control deslizante para tiempo
- Selector de dificultad
- Visualización en tiempo real de la receta generada
- Animaciones suaves
- Diseño responsive para móvil y desktop

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue primero para discutir qué te gustaría cambiar.

## 📄 Licencia

MIT

## 🐛 Problemas Conocidos

Si encuentras algún error, por favor abre un issue en GitHub.

## 💡 Mejoras Futuras

- [ ] Guardar recetas favoritas
- [ ] Compartir recetas
- [ ] Modo oscuro
- [ ] Exportar recetas a PDF
- [ ] Integración con lista de compras
- [ ] Historial de recetas generadas

---

**Desarrollado con ❤️ usando Groq AI**
