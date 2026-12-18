<div align="center">

# 🐼 IC1 Master — Integrated Chinese Vol. 1

### **Laboratorio Interactivo de Chino Mandarín (Caracteres Simplificados)**

![Estado del Proyecto](https://img.shields.io/badge/Estado-Bloque%20A%20Completado-16a34a?style=for-the-badge)
![Libro Base](https://img.shields.io/badge/Texto-Integrated%20Chinese%20Vol.%201%20(4th%20Ed.)-c1121f?style=for-the-badge)
![Tecnología](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20JS-e07b18?style=for-the-badge)
![Audio](https://img.shields.io/badge/TTS-zh--CN%20Nativo-0891b2?style=for-the-badge)
![Offline](https://img.shields.io/badge/Uso-100%25%20Offline%20%2F%20GitHub%20Pages-7c3aed?style=for-the-badge)

*Aplicación web educativa de un solo archivo (`index.html`), diseñada para complementar paso a paso el estudio autodidacta del libro **Integrated Chinese 1 (Simplified Characters, 4th Edition)** de **Yuehua Liu y Tao-chung Yao (Cheng & Tsui)**.*

</div>

---

## 🎯 Objetivo del Proyecto y Hoja de Ruta

**IC1 Master** busca cubrir de forma interactiva y gamificada las **10 lecciones** completas del Volumen 1 (más la sección inicial *Basics*), estructuradas en **3 bloques progresivos** para mantener el rigor didáctico, la fluidez en dispositivos móviles/tablets y un aprendizaje acumulativo.

| Bloque | Cobertura del Libro | Estado | Progreso |
| :--- | :--- | :---: | :---: |
| 🟩 **Bloque A** | `Basics` + Lecciones **1 a 4** | ✅ **Completado** | `40%` (4/10) |
| 🟨 **Bloque B** | Lecciones **5, 6 y 7** | 🔜 *Próximamente* | `—` |
| 🟦 **Bloque C** | Lecciones **8, 9 y 10** | ⏳ *Planificado* | `—` |

---

## 📚 Estructura Curricular (Referencia al Libro de Texto)

> Basado en el índice oficial de **Integrated Chinese, Volume 1, 4th Edition (Simplified Characters)** — *中文听说读写* — Editorial **Cheng & Tsui**.

### 🟩 Bloque A — Fundamentos y Vida Cotidiana *(Implementado)*
| Módulo | Título (Libro) | Chino | Contenidos Clave en la App |
| :---: | :--- | :---: | :--- |
| 🧱 **Basics** | Fundamentos del Mandarín | 拼音/汉字 | Estructura silábica, Pinyin, 4 tonos + neutro, orden de trazos, orden SVO y expresiones de aula. |
| 👋 **L1** | **Greetings** | 问候 | Diálogos 1 y 2 (*Exchanging Greetings / Where Are You From?*), `姓 / 叫 / 是`, preguntas con `吗` y `呢`, adverbio `也`. |
| 👨‍👩‍👧 **L2** | **Family** | 家庭 | Diálogos 1 y 2 (*Family Photo / Discussing Family*), `有 / 没有`, clasificadores `口 / 个`, `二` vs `两`, `都` y profesiones. |
| 📅 **L3** | **Time and Date** | 时间和日期 | Diálogos 1 y 2 (*Birthday Dinner / Dinner Invitation*), fechas (Año-Mes-Día), horas (`点/半/刻/分/零/差`), `请...吃饭` y preguntas *A-not-A*. |
| 🎨 **L4** | **Hobbies** | 爱好 | Diálogos 1 y 2 (*Discussing Hobbies / Let's Play Ball*), `喜欢`, `打` vs `踢`, `还是` vs `或者`, sugerencias con `好吗` y complemento `得`. |

### 🟨 Bloque B — Interacción Social y Estudio *(Próxima Fase)*
- **L5:** *Visiting Friends* (看朋友) — *Dialogue: Visiting a Friend's Place / Narrative: At a Friend's Place*
- **L6:** *Making Appointments* (约时间)
- **L7:** *Studying Chinese* (学中文)

### 🟦 Bloque C — Rutina, Compras y Transporte *(Fase Final)*
- **L8:** *School Life* (学校生活)
- **L9:** *Shopping* (买东西)
- **L10:** *Transportation* (交通)

---

## ✨ Características Principales de la App (Bloque A)

| Módulo / Herramienta | Descripción |
| :--- | :--- |
| 🎴 **Flashcards SRS (SM-2)** | **246 tarjetas** de repetición espaciada (todo el vocabulario + **30 oraciones de gramática por lección**), organizadas en mazos aleatorios de 10. |
| 🧠 **Práctica Inteligente** | Banco de **140 ejercicios** (`Basics`: 20 · `L1`–`L4`: 30 c/u) con explicaciones, pistas y filtro por lección, cantidad y dificultad (**Básico, Intermedio, Avanzado, Mixto**). |
| 🎧 **Modo Escucha (zh-CN)** | **75 ejercicios auditivos** (15 por módulo) con síntesis de voz nativa (`window.speechSynthesis`), botón *Escuchar de nuevo* y selector de velocidad (**1.0x / 0.75x**). |
| 🎯 **Quiz / Examen Personalizado** | Configurador unificado para evaluar cualquier combinación de lecciones, número de preguntas, dificultad y temporizador opcional. |
| 📖 **Manual de Usuario Integrado** | Guía completa para el estudiante con acordeones desplegables sobre navegación, modos de práctica, colores de tonos, *tone sandhi* y rutina diaria. |
| 📊 **Progreso y Gamificación** | Seguimiento local (`localStorage`) de **XP**, nivel, días activos, días congelados, combo de aciertos, dominio real por módulo y logros. |
| 🎨 **Experiencia Visual** | Código de colores por tonos en Pinyin, modo claro/oscuro, opción para ocultar Pinyin/traducción y diseño responsivo optimizado para Android, tablets y PC. |

---

## 🎨 Código de Colores para los Tonos del Mandarín

Para acelerar el reconocimiento auditivo y visual del Pinyin, toda la app aplica un esquema cromático consistente:

- <span style="color:#dc2626">**1.er tono (`¯`) — Rojo:**</span> Alto y plano (ej. *mā* 妈 — mamá)
- <span style="color:#16a34a">**2.º tono (`´`) — Verde:**</span> Ascendente (ej. *má* 麻 — cáñamo)
- <span style="color:#2563eb">**3.er tono (`ˇ`) — Azul:**</span> Bajo descendente-ascendente (ej. *mǎ* 马 — caballo)
- <span style="color:#9333ea">**4.º tono (`ˋ`) — Morado:**</span> Descendente y firme (ej. *mà* 骂 — regañar)
- <span style="color:#64748b">**Tono neutro (`·`) — Gris:**</span> Corto y suave (ej. *ma* 吗)

---

## 🚀 Cómo Usar o Desplegar

1. **En línea (GitHub Pages):** Activa GitHub Pages en *Settings → Pages* apuntando a la rama principal (`main` / `root`) donde se encuentra `index.html`.
2. **En local / Offline:** Descarga el archivo `index.html` y ábrelo en cualquier navegador moderno (recomendado Chrome en PC o tablet Android).
3. **Configuración de voz (`zh-CN`):** Dentro de la app, ve a **Ajustes (⚙️) → Voz**, pulsa *Actualizar voces* y selecciona una voz de **Chino (China continental)**.

---

## 👨‍🏫 Autoría y Contacto

<div align="center">

**Creación y Diseño Didáctico con IA por:**  
### **Producciones e Inversiones Sathya**  
**Prof. Jesús Pulido**  
📱 Tlfs: +58 424 728.3199 / +58 416 291.6426  
✉️ E-mail: jeshua166@gmail.com  

---

<sub>*Aviso: Esta aplicación es una herramienta educativa independiente de apoyo al estudio. **Integrated Chinese** es una marca y obra publicada por **Cheng & Tsui Company, Inc.***</sub>

</div>
