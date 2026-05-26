const [, , method, endpoint, ...args] = process.argv;

// Mostrar los argumentos recibidos
console.log('Method:', method);
console.log('Endpoint:', endpoint);
console.log('Otros argumentos:', args);

// URL de la API
const API_URL = 'https://fakestoreapi.com/products';

// Funcion principal 
async function main() {
    try {
        //Validar GET
        switch (method) {
            case 'GET':
                // verificar que el endpoint es exactamente "products"

                if (endpoint === 'products') {
                    const res = await fetch(API_URL);
                    const data = await res.json();
                    console.log(data); // muestra todo el array
                }
                // Si el endpoint es "products/7" o similar
                else if (endpoint?.startsWith('products/')) {
                    const id = endpoint.split('/')[1]; // Extraemos el ID del producto 
                    const res = await fetch(`${API_URL}/${id}`);
                    const data = await res.json();
                    console.log(data); // muestra el producto
                } else console.log('Usa: GET products o GET products/7');
                break;

            // Validar POST
            case 'POST':
                // El endpoint debe ser exactamente "products"
                if (endpoint !== 'products') {
                    console.log('Endpoint debe ser products');
                    return;
                }

                const [title, price, category] = args;

                //validamos que existan los 3 datos

                if (!title || !price || !category) {

                    console.log('Faltan: título precio categoría');
                    return;
                }
                //creamos el nuevo producto
                const newProduct = {
                    title, price: parseFloat(price), category,
                    description: 'Producto creado desde Node.js',
                };
                const resPost = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newProduct)
                });
                const created = await resPost.json();
                console.log(created);
                break;

            // Validar DELETE
            case 'DELETE':
                // El endpoint debe ser "products/7" o similar
                if (!endpoint?.startsWith('products/')) {
                    return console.log('Usa: DELETE products/7');
                }
                // Extraemos el ID del producto a eliminar
                const id = endpoint.split('/')[1];

                // Realizamos la petición DELETE
                const resDel = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                const deleted = await resDel.json();
                console.log(deleted);
                break;
            // Si el método no es válido    
            default:
                console.log('Método inválido. Usa GET, POST o DELETE');
        }
    } catch (error) {
        // Si ocurre un error, lo mostramos en la consola
        console.error('Error:', error.message);
    }
}

main();