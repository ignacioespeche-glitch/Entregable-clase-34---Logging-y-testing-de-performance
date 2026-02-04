# Entregable Clase 34 – Logging y testing de performance

Proyecto desarrollado con **Node.js**, **Express** y **Winston**, correspondiente a la **Clase 34** del curso **Programación Backend** de **Coderhouse**.

El objetivo de este entregable es implementar un sistema de **logging** con distintos niveles de severidad y verificar su funcionamiento tanto por consola como mediante un archivo de errores.

---

## Tecnologías utilizadas

- Node.js 
- Express
- Winston
- npm

---

## Instalación

1. Clonar el repositorio o descargar el proyecto.
2. Posicionarse en la carpeta raíz del proyecto.
3. Ejecutar el siguiente comando para instalar las dependencias:

```bash
npm install
```

Ejecución del proyecto

Para iniciar el servidor, ejecutar:

```bash
npm start
```
El servidor se levanta en el puerto 8080

# Endpoint de prueba de logging
GET /loggerTest

Este endpoint genera logs en todos los niveles configurados en Winston:

- debug
- http
- info
- warning
- error
- fatal

# Comportamiento esperado:

- Todos los logs se muestran por consola.
- Los logs de nivel error y fatal se guardan en el archivo errors.log.

# Archivos principales

- src/app.js: configuración del servidor Express y del logger.
- errors.log: archivo donde se registran los logs de error y fatal.

# AUTOR: IGNACIO ESPECHE