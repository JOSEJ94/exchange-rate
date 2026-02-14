# Cómo Publicar en GitHub Pages

## Opción 1: Quick Deploy (Recomendado)

### 1. Crear repositorio en GitHub
```bash
# En tu carpeta del proyecto
git init
git add .
git commit -m "Initial commit: Currency Exchange Converter"
```

### 2. Crear repositorio en GitHub.com
- Ve a https://github.com/new
- Crea un repositorio (por ejemplo: `exchange-rate`)
- **NO** inicialices con README, .gitignore o licencia

### 3. Conectar y subir
```bash
# Reemplaza 'tu-usuario' con tu nombre de usuario de GitHub
git remote add origin https://github.com/tu-usuario/exchange-rate.git
git branch -M main
git push -u origin main
```

### 4. Activar GitHub Pages
1. Ve a tu repositorio en GitHub
2. Click en **Settings** (Configuración)
3. En el menú lateral, click en **Pages**
4. En **Source**, selecciona la rama **main** y carpeta **/ (root)**
5. Click en **Save**
6. Espera 1-2 minutos

✅ **Tu sitio estará disponible en**: `https://tu-usuario.github.io/exchange-rate/`

---

## Opción 2: Usando GitHub CLI

Si tienes GitHub CLI instalado:

```bash
# Crear el repositorio directamente desde la terminal
gh repo create exchange-rate --public --source=. --remote=origin --push

# Activar GitHub Pages
gh api repos/:owner/exchange-rate/pages -X POST -f "source[branch]=main" -f "source[path]=/"
```

---

## Verificación

Una vez publicado, verifica:

1. ✅ La página carga correctamente
2. ✅ Las banderas de monedas se muestran (SVG files)
3. ✅ La API externa funciona (tasas actualizadas)
4. ✅ El fallback funciona si la API falla
5. ✅ El cambio de idioma funciona (ES/EN)
6. ✅ El diseño responsive funciona en móvil

---

## Solución de Problemas Comunes

### Las banderas no se muestran
- Verifica que la carpeta `assets/img/flags/` se haya subido al repositorio
- Los archivos `.png` (que son SVGs) deben estar presentes

### La API no funciona
- Esto es normal si la API tiene restricciones CORS
- La aplicación automáticamente usará los datos de fallback
- Los usuarios seguirán viendo conversiones (con tasas guardadas)

### Error 404
- Asegúrate de que `index.html` esté en la raíz del repositorio
- Espera unos minutos después de activar GitHub Pages

---

## Mejoras Opcionales

### Agregar dominio personalizado
En Settings > Pages > Custom domain, puedes agregar tu propio dominio.

### Agregar HTTPS (Automático)
GitHub Pages incluye HTTPS automático con certificado SSL gratuito.

### README.md
Crea un archivo `README.md` para documentar tu proyecto:

```markdown
# Live Exchange - Conversor de Divisas

Conversor de divisas en tiempo real con soporte para múltiples monedas.

🔗 **Demo**: https://tu-usuario.github.io/exchange-rate/

## Características
- ✅ Conversión en tiempo real
- ✅ 9 monedas soportadas
- ✅ Interfaz bilingüe (Español/Inglés)
- ✅ Diseño responsive
- ✅ Modo offline con datos de respaldo

## Tecnologías
- HTML5
- CSS3
- JavaScript (Vanilla)
- API: cdn.moneyconvert.net
```

---

## Comandos Útiles

```bash
# Ver el estado del repositorio
git status

# Actualizar el sitio después de cambios
git add .
git commit -m "Descripción de los cambios"
git push

# Los cambios se reflejarán en GitHub Pages en 1-2 minutos
```
