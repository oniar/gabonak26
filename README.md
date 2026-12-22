# Expediente 017 — El tesoro desaparecido

Juego web estático en español para dos niños que juegan por separado en sus propios dispositivos.

## Publicar en Vercel

1. Descomprime `expediente-017.zip`.
2. Sube la carpeta a un repositorio nuevo de GitHub.
3. Entra en https://vercel.com/new e importa ese repositorio.
4. Vercel detectará el proyecto estático. No configures build command ni output directory.
5. Pulsa **Deploy**. Comparte la URL con cada jugador.

También puedes usar Vercel CLI desde la carpeta del proyecto:
```bash
npm i -g vercel
vercel
```

## Características

- Seis pruebas de misterio y lógica.
- Temporizador de 60 minutos.
- Dos pistas por prueba.
- Progreso guardado en el almacenamiento local del navegador.
- Diseño adaptable a móvil, tablet y escritorio.
- Sin dependencias, backend ni base de datos.

## Importante: juego independiente

Cada dispositivo guarda su propia partida en su navegador. Los jugadores pueden competir comparando el tiempo final, pero esta versión no tiene clasificación compartida ni sincronización entre dispositivos.

## Personalización

Las pruebas, soluciones y pistas están en `public/game.js`, dentro del array `challenges`. Puedes editar textos y respuestas directamente.
