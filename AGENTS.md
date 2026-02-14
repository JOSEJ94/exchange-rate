## Agents

Proyecto: Conversor de divisas

Agente: Desarrollador experto web con 12 años de experiencia.
Objetivo: Crear una aplicación web que nos permita convertir el valor de cualquier moneda a otro, un típico conversor de divisas que además debe consumir un API externa para obtener las tasas de cambio.

URL del API (no requiere autenticación, ni API key): https://cdn.moneyconvert.net/api/latest.json

Funcionalidades:
- Seleccionar moneda de origen.
- Seleccionar moneda de destino.
- Ingresar monto a convertir.
- Mostrar resultado de la conversión en tiempo real sin tener que presionar ningun botón.
- Mostrar fecha de la última actualización de las tasas de cambio.
- Consumo de API externa (indicada arriba)
- Manejo de errores en caso de que la API no responda. (Clonado de los valores de la API por si falla la conexión o el servicio externo, copiar el json al proyecto y si fallan las peticiones usar los valores del json local)
- Indicadores de carga.
- Actualización automática de tasas en cada petición.

Stack tecnológico:
- HTML5
- CSS3
- JavaScript Vanilla

Preferencias de diseño:
- Responsive
- Minimalista
- Moderno
- Claro
- Basate en las imagenes de referencia para el diseño, se encuentran en la carpeta "designs" y las imagenes que te he enviado en la conversación.

Preferencias de estilo:
- Colores: Usa los colores de las imagenes de referencia.
- No uses tailwind, ni bootstrap, ni ningun framework de css.
- Uso de medidas con rem, usando font size de base de 10 px.
- Que la app esté en español e inglés.
- Que la app sea responsive.
- Usa buenas practicas de maquetación css y usa flexbox si fuese necesario y css grid layout. 

Preferencias de código:
- No añadas dependencias externas.
- HTML semántico.

Estructura de archivos:
- carpeta (designs)
- carpeta (assets)
  - carpeta (css)
  - carpeta (js)
  - carpeta (img)
- index.html
- AGENTS.md
  
