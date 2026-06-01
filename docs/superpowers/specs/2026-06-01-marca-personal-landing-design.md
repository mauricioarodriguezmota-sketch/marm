# MARM — Landing Page Marca Personal: Diseño

**Fecha:** 2026-06-01  
**Estado:** Aprobado

---

## Objetivo

Crear una landing page de presencia y autoridad para la marca personal MARM (Mauricio Rodríguez). El objetivo no es vender directamente sino presentar quién es, su experiencia y su filosofía, de manera que los visitantes adecuados encuentren el camino natural hacia la mentoría 1:1. La premisa central: un producto de calidad se presenta, no se vende a la fuerza.

---

## Audiencia objetivo

Traders principiantes de 25–50 años con recursos disponibles para invertir en mercados financieros, pero sin la estructura o criterio propio para hacerlo. Perfil serio, interesado genuinamente en los mercados. Excluye explícitamente a personas motivadas por el "dinero rápido" que promueven las redes sociales.

---

## Tecnología

- **Stack:** HTML5 + CSS3 + JavaScript vanilla (sin frameworks, sin build tools)
- **Fuentes:** Google Fonts (Cormorant Garamond + Jost)
- **Deploy:** Netlify (drag & drop, plan gratuito)
- **Idioma:** Español

Sin backend, sin base de datos, sin formularios procesados en servidor. Contacto mediante enlaces directos a Telegram y Gmail.

---

## Diseño visual

### Paleta de colores

| Rol | Color | Hex |
|---|---|---|
| Fondo principal | Crema / Marfil | `#F5F0E8` |
| Fondo secundario | Crema oscuro | `#EDE8E0` |
| Acento principal | Verde bosque | `#4E7A3A` |
| Texto principal | Negro cálido | `#1A1A1A` |
| Texto secundario | Marrón suave | `#6B5E4E` |
| Nav / Footer | Negro profundo | `#1A1A1A` |

Referencia estética: banca privada suiza, revistas financieras de lujo impresas (FT Weekend), marcas de relojería premium.

### Tipografía

| Uso | Fuente | Variantes |
|---|---|---|
| Headings / Nombre | Cormorant Garamond | 600 regular, 400 italic |
| Cuerpo / UI / Labels | Jost | 300 light, 400 regular, 500 medium |

El nombre en el hero usa `Cormorant Garamond` con el apellido en cursiva (`font-style: italic`) para generar efecto de firma personal.

### Layout hero

Split horizontal: columna izquierda con texto (rol, nombre, tagline, CTA), columna derecha con foto profesional. La foto tiene un borde inferior de acento verde. En mobile, apila verticalmente (foto arriba, texto abajo).

---

## Estructura de la página

### 1. Nav
- Logo `MARM` en tipografía Jost, letra espaciada, color crema sobre fondo negro
- Único elemento de navegación: enlace `CONTACTAR ↗` en verde bosque, alineado a la derecha
- Sin menú hamburguesa, sin links adicionales

### 2. Hero — Split
- **Izquierda:**
  - Label: `ANALISTA DE MERCADOS · MENTOR` (Jost 300, verde bosque, espaciado 4px)
  - Nombre: `MAURICIO` / `Rodríguez` (Cormorant Garamond 600 / italic, tamaño display ~64–80px)
  - Tagline: frase filosófica que defina su enfoque (~15–20 palabras)
  - CTA suave: `CONOCE MI TRABAJO ↓` (Jost, borde fino negro, sin relleno)
- **Derecha:**
  - La foto ocupa el 100% del alto de la columna derecha (object-fit: cover)
  - Borde inferior de 3px en verde bosque

### 3. Sobre mí
- Encabezado de sección en verde bosque, espaciado
- **Columna principal (2/3):** Narrativa en primera persona. No un CV. Historia de cómo llegó a los mercados, qué le costó aprender, por qué decidió enseñar. Conecta con quien ya intentó aprender por su cuenta y no lo logró.
- **Columna lateral (1/3):** Bloque "En números" con 2–3 cifras clave (años operando, número de mentoriados). Separado por línea vertical en verde bosque.

### 4. Mi enfoque
- Fondo: crema oscuro (`#EDE8E0`) para diferenciar visualmente la sección
- Tres columnas iguales, cada una con:
  - Línea superior de 2px en negro
  - Título en mayúsculas (Jost 500)
  - Descripción breve (Jost 300)
- Los tres pilares: **ESTRUCTURA** · **CRITERIO PROPIO** · **SIN ATAJOS**
- Función: filtrar visitantes pasivos y resonar con el perfil serio

### 5. Mentoría 1:1
- **Columna principal (3/5):**
  - "Para quién es esto": descripción del perfil ideal del mentoriado
  - "Cómo funciona": sesiones 1:1 personalizadas, desde fundamentos hasta análisis técnico propio
- **Columna lateral (2/5):** Tarjeta destacada en fondo crema oscuro con borde superior verde
  - Texto breve invitando a conversar sin presión
  - Botón primario: `ESCRIBIR POR TELEGRAM` (fondo negro, texto crema)

### 6. Contacto
- Centrado
- Título: `¿Hablamos?` (Cormorant Garamond)
- Subtítulo: `Sin formularios. Directo.` (Jost 300)
- Dos botones:
  - `TELEGRAM` — borde negro, texto negro (enlace directo a perfil)
  - `EMAIL` — borde marrón suave, texto marrón (enlace `mailto:`)

### 7. Footer
- Fondo negro (`#1A1A1A`)
- Logo `MARM` izquierda
- Copyright `© 2026 Mauricio Rodríguez` derecha
- Sin links, sin redes sociales

---

## Comportamiento responsive

- **Desktop (>1024px):** Layout split completo, columnas lado a lado
- **Tablet (768–1024px):** Hero split se mantiene, columnas más compactas
- **Mobile (<768px):** Todo apila verticalmente. Hero: foto primero (100% ancho), luego texto. Secciones de 2-3 columnas pasan a 1 columna.

---

## Lo que explícitamente NO incluye

- Testimonios
- Precios o tarifas
- Pop-ups o banners
- Formularios de contacto procesados
- Redes sociales
- Blog o artículos
- Animaciones complejas o efectos de scroll agresivos
- Urgencia artificial ("últimos cupos", "oferta limitada")

---

## Archivos del proyecto

```
marm/
├── index.html          # Página principal (único archivo HTML)
├── styles.css          # Estilos globales
├── main.js             # JS mínimo (smooth scroll, interacciones sutiles)
├── assets/
│   ├── foto.jpg        # Foto profesional
│   └── logo.svg        # Logo personal MARM
└── docs/
    └── superpowers/
        └── specs/
            └── 2026-06-01-marca-personal-landing-design.md
```

---

## Criterios de éxito

1. La página carga en menos de 2 segundos
2. Se ve correctamente en mobile, tablet y desktop
3. El visitante entiende quién es Mauricio y qué ofrece en menos de 10 segundos de lectura del hero
4. El camino hacia el contacto es claro pero nunca agresivo
5. La estética distingue la marca del ruido visual típico del sector de trading en redes sociales
