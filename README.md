# Digital Boy — digitalboy.gg

Migración del sitio web de Framer a Next.js 15 + Tailwind CSS + Framer Motion.

## Stack

- **Framework**: Next.js 15 (App Router)
- **Estilos**: Tailwind CSS v3
- **Animaciones**: Framer Motion v11
- **Iconos**: Lucide React
- **Tipografías**: Space Grotesk 700 + Roboto Mono 400 (Google Fonts)
- **Deploy**: Vercel

## Estructura del proyecto

```
src/
├── app/
│   ├── globals.css       # Base styles, fuentes, utilidades custom
│   ├── layout.tsx        # Root layout con metadata SEO
│   └── page.tsx          # One-pager: ensambla todos los componentes
├── components/
│   ├── Navbar.tsx        # Navbar fija con efecto scroll
│   ├── Hero.tsx          # Hero + Vending Machine animada
│   ├── Brands.tsx        # Marquee infinito de clientes
│   ├── Fighters.tsx      # Scroll horizontal de talentos
│   ├── Perks.tsx         # Grid de servicios con progress bars
│   ├── Manifesto.tsx     # Sección "MIND INSPIRES BOUNDLESS..."
│   ├── ForSection.tsx    # For Talents / For Brands
│   └── Footer.tsx        # Footer con columnas + giant text
└── lib/
    └── fighters.ts       # Data de talentos (editable)
```

## Setup local

```bash
# 1. Instalar dependencias
npm install

# 2. Correr en desarrollo
npm run dev

# 3. Abrir en el browser
open http://localhost:3000
```

## Deploy en Vercel

```bash
# Opción A: desde la CLI
npx vercel

# Opción B: conectar repo en vercel.com
# 1. Push a GitHub
# 2. Importar proyecto en vercel.com
# 3. Deploy automático en cada push a main
```

## Personalización

### Agregar/editar talentos
Editá el archivo `src/lib/fighters.ts`. Cada fighter tiene:
```ts
{
  id: string           // slug único
  name: string         // nombre para mostrar
  game: string         // juego/categoría
  image: string        // URL de imagen (Unsplash o propia)
  socials: {
    youtube?: string
    instagram?: string
    tiktok?: string
  }
  bgColor: string      // color de fondo de la card
}
```

### Cambiar colores
Los colores base están en `tailwind.config.ts`:
```ts
colors: {
  bg: "#2a2a28",        // fondo principal
  cream: "#e8d9ca",     // texto principal
  orange: "#f4711e",    // acento naranja
  "bg-blue": "#2d3a50", // fondo cards activas
}
```

### Imágenes propias
Reemplazá las URLs de Unsplash en `src/lib/fighters.ts` con tus imágenes reales.
Podés hostearlas en `/public/fighters/` y referenciarlas como `/fighters/nombre.jpg`.

## Paleta de colores

| Token | Hex | Uso |
|-------|-----|-----|
| `bg` | `#2a2a28` | Fondo general |
| `cream` | `#e8d9ca` | Texto principal, títulos |
| `orange` | `#f4711e` | Acento, subtítulos mono |
| `bg-card` | `#313130` | Cards de servicios |
| `bg-blue` | `#2d3a50` | Cards activas (Perks) |

## Tipografías

| Familia | Peso | Uso |
|---------|------|-----|
| Space Grotesk | 700 | Todos los headings y títulos |
| Roboto Mono | 400 | Subtítulos, body, labels |
