# 💱 Live Exchange - Conversor de Divisas

<div align="center">

![Live Exchange](screenshots/demo-main.png)

**Conversor de divisas en tiempo real con soporte multiidioma y diseño moderno**

[🌐 Demo en Vivo](https://josej94.github.io/exchange-rate/) | [📖 Documentación](#características) | [🚀 Despliegue](DEPLOY.md)

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Deployed-success?logo=github)](https://josej94.github.io/exchange-rate/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)

</div>

---

## ✨ Características

- 🔄 **Conversión en tiempo real** - Los resultados se actualizan automáticamente mientras escribes
- 🌍 **9 monedas soportadas** - USD, EUR, GBP, JPY, CAD, AUD, CHF, CNY, MXN
- 🌐 **Interfaz bilingüe** - Español e Inglés con cambio instantáneo
- 📱 **Diseño responsive** - Se adapta perfectamente a cualquier dispositivo
- 🎨 **UI moderna** - Gradientes, glassmorphism y animaciones suaves
- ⚡ **Tasas actualizadas** - Consume API externa para obtener tasas en vivo
- 💾 **Modo offline** - Sistema de fallback con datos guardados localmente
- ♿ **Accesible** - Etiquetas ARIA y navegación por teclado
- 🔁 **Intercambio rápido** - Botón swap para invertir monedas con un clic

## 🖼️ Capturas de Pantalla

<div align="center">

| Conversión en Tiempo Real | Intercambio de Monedas |
|:-------------------------:|:----------------------:|
| ![Conversión](screenshots/demo-conversion.png) | ![Swap](screenshots/demo-swap.png) |

</div>

## 🚀 Demo

Prueba la aplicación aquí: **[https://josej94.github.io/exchange-rate/](https://josej94.github.io/exchange-rate/)**

## 🛠️ Tecnologías

Este proyecto está construido con tecnologías web puras, sin frameworks ni dependencias externas:

- **HTML5** - Estructura semántica
- **CSS3** - Diseño moderno con gradientes, animaciones y responsive design
- **JavaScript (Vanilla)** - Lógica de la aplicación sin librerías
- **API Externa** - [MoneyConvert API](https://cdn.moneyconvert.net/api/latest.json) para tasas de cambio

### Arquitectura

```
exchange-rate/
├── index.html              # Estructura principal
├── assets/
│   ├── css/
│   │   └── styles.css      # Estilos (rem-based, mobile-first)
│   ├── js/
│   │   ├── api.js          # Integración con API y fallback
│   │   ├── app.js          # Lógica principal de la aplicación
│   │   └── i18n.js         # Sistema de internacionalización
│   └── img/
│       └── flags/          # Iconos de banderas (SVG)
├── data/
│   └── fallback-rates.json # Tasas de respaldo
└── designs/
    └── exchange.png        # Diseño de referencia
```

## 📦 Instalación Local

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/JOSEJ94/exchange-rate.git
   cd exchange-rate
   ```

2. **Inicia un servidor local**
   
   Opción 1 - Python:
   ```bash
   python3 -m http.server 8000
   ```
   
   Opción 2 - Node.js:
   ```bash
   npx serve
   ```
   
   Opción 3 - PHP:
   ```bash
   php -S localhost:8000
   ```

3. **Abre en el navegador**
   ```
   http://localhost:8000
   ```

## 💡 Uso

1. **Ingresa la cantidad** en el campo "TÚ ENVÍAS"
2. **Selecciona las monedas** de origen y destino en los dropdowns
3. **Observa el resultado** que se calcula automáticamente
4. **Usa el botón swap (⇅)** para intercambiar las monedas
5. **Cambia el idioma** con el botón ES/EN en la esquina superior derecha

### Características Técnicas

- **Conversión automática**: No necesitas presionar ningún botón, la conversión se actualiza mientras escribes
- **Manejo de errores**: Si la API falla, la app usa datos guardados automáticamente
- **Persistencia**: Tu preferencia de idioma se guarda en localStorage
- **Indicadores visuales**: Punto verde indica que las tasas están actualizadas
- **Timestamp**: Muestra la fecha y hora de la última actualización

## 🌐 API

La aplicación consume la API pública de MoneyConvert:

```
https://cdn.moneyconvert.net/api/latest.json
```

**Características de la API:**
- ✅ No requiere autenticación
- ✅ No requiere API key
- ✅ Tasas actualizadas regularmente
- ✅ Todas las monedas relativas a USD

### Sistema de Fallback

La aplicación implementa un sistema de respaldo de 3 niveles:

1. **API Externa** (primera opción)
2. **LocalStorage** (si la API falla)
3. **Archivo JSON local** (si localStorage no está disponible)
4. **Tasas hardcodeadas** (último recurso)

## 🎨 Diseño

El diseño está basado en principios modernos de UI/UX:

- **Paleta de colores**: Gradiente azul oscuro (#0a1929 a #1a2332)
- **Efectos**: Glassmorphism, sombras suaves, animaciones CSS
- **Tipografía**: System fonts (-apple-system, Segoe UI, Inter, Roboto)
- **Espaciado**: Sistema basado en rem (base: 10px = 1rem)
- **Responsive**: Mobile-first con breakpoints en 768px y 480px

## 📱 Soporte de Navegadores

- ✅ Chrome/Edge (últimas 2 versiones)
- ✅ Firefox (últimas 2 versiones)  
- ✅ Safari (últimas 2 versiones)
- ✅ Mobile Safari (iOS 12+)
- ✅ Chrome Mobile (Android 8+)

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si tienes ideas para mejorar el proyecto:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

**Jose Rojas** - [@JOSEJ94](https://github.com/JOSEJ94)

---

<div align="center">

**⭐ Si te gustó este proyecto, dale una estrella en GitHub ⭐**

Hecho con ❤️ usando HTML, CSS y JavaScript puro

</div>
