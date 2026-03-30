# 🚀 Portafolio — Sergio Espinosa

Portafolio personal desarrollado con **Vue 3** y **Bootstrap 5**. Muestra mis proyectos, habilidades, experiencia y datos de contacto de forma moderna y responsive.

---

## ✨ Características

- 🏠 **Inicio** — Hero section, grid de habilidades y línea de tiempo de experiencia
- 👤 **Sobre mí** — Biografía, estadísticas y tecnologías que manejo
- 🗂️ **Proyectos** — Cards con búsqueda/filtro en tiempo real y sistema de favoritos
- 📬 **Contacto** — Formulario funcional con validación (integrado con Web3Forms)
- 💾 Favoritos persistidos en `localStorage` via Pinia
- 📱 Diseño 100% responsive (mobile-first)
- 🎞️ Animaciones con Intersection Observer

---

## 🛠️ Tech Stack

| Categoría | Tecnología |
|-----------|-----------|
| Framework | Vue 3 (Composition API) |
| UI | Bootstrap 5.3 |
| Routing | Vue Router 4 |
| Estado | Pinia |
| HTTP | Axios |
| Build | Vue CLI 5 |
| Estilos | SCSS / CSS Scoped |
| Formularios | Web3Forms |

---

## 📁 Estructura del Proyecto

```
src/
├── assets/          # Imágenes y recursos estáticos
├── components/      # Componentes reutilizables
│   ├── AppFooter.vue
│   ├── SobreMi.vue
│   ├── Timeline.vue
│   └── ProyectoCard.vue
├── composable/      # Custom hooks (lógica reutilizable)
│   ├── useContacto.js
│   ├── useScrollAnimation.js
│   └── useDebounce.js
├── router/          # Configuración de rutas
├── store/           # Pinia store (favoritos)
├── views/           # Páginas principales
│   ├── HomeView.vue
│   ├── SobreMiView.vue
│   ├── ProyectosView.vue
│   └── ContactoView.vue
├── App.vue
└── main.js
```

---

## ⚙️ Instalación y uso

### 1. Clonar el repositorio

```bash
git clone https://github.com/sergioespinosae-ux/Nuevo_Portafolio.git
cd portafolio_sergio
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
VUE_APP_WEB3FORMS_KEY=tu-clave-de-web3forms
```

> Obtén tu clave gratuita en [web3forms.com](https://web3forms.com)

### 4. Iniciar en modo desarrollo

```bash
npm run serve
```

### 5. Compilar para producción

```bash
npm run build
```

### 6. Linting

```bash
npm run lint
```

---

## 🌐 Rutas

| Ruta | Vista | Descripción |
|------|-------|-------------|
| `/` | HomeView | Página principal |
| `/sobre-mi` | SobreMiView | Información personal |
| `/proyectos` | ProyectosView | Galería de proyectos |
| `/contacto` | ContactoView | Formulario de contacto |

---

## 📦 Scripts disponibles

```bash
npm run serve    # Servidor de desarrollo
npm run build    # Build de producción
npm run lint     # Linting y corrección de código
```

---

## 👤 Autor

**Sergio Espinosa**  
- GitHub: [@sergioespinosae-ux](https://github.com/sergioespinosae-ux)  
- LinkedIn: [Sergio Espinosa](https://www.linkedin.com/in/sergio-espinosa-ux)

---

## 📄 Licencia

Este proyecto es de uso personal. Todos los derechos reservados © Sergio Espinosa.
