# Mi proyecto pre-entrega – Cliente para FakeStore

Este es un programa sencillo que aprendí a hacer en Node.js. Se conecta a una API que simula una tienda online (FakeStore) y me permite ver productos, agregar uno nuevo o eliminar alguno.

## Requisitos

- Node.js (versión 18 o más nueva)

## Uso del programa - 💻

### 1. Consultar todos los productos (GET)

```bash
npm run start GET products
```
### 2. Consultar un producto específico por ID (GET)

```bash
npm run start GET products/id

ej. npm run start GET products/15
```
### 3. Crear un nuevo producto (POST)

```bash
npm run start POST products :title :price :category

ej: npm run start POST products T-Shirt-Rex 300 remeras
```

### 4. Eliminar un producto (DELETE)

```bash
npm run start DELETE products/id

ej: npm run start DELETE products/7
```
## Estructuras y funciones que utilicé en mi programa

- process.argv → para leer lo que escribo en la terminal.

- switch → para decidir si es GET, POST o DELETE.

- if → para revisar que el endpoint sea válido (por ejemplo, products o products/7).

- fetch con async/await → para pedirle cosas a la API de FakeStore.

- try/catch → para atrapar errores (como que no haya internet o que el ID no exista).