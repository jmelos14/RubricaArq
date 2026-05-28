const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 8080; // Azure App Service define el puerto dinámicamente

app.use(express.json());
app.use(express.static(__dirname));

// Permitir que el backend sirva también los archivos estáticos del frontend

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Base de datos simulada en memoria (Productos del Black Friday)
const productos = [
    { id: 1, nombre: "Smart TV 55' 4K", precioOriginal: 600, precioBlackFriday: 399, stock: 50 },
    { id: 2, nombre: "Laptop Gamer Setup", precioOriginal: 1200, precioBlackFriday: 899, stock: 15 },
    { id: 3, nombre: "Auriculares Inalámbricos", precioOriginal: 100, precioBlackFriday: 49, stock: 200 }
];

// Endpoint 1: Obtener productos disponibles
app.get('/api/productos', (req, res) => {
    res.json(productos);
});

// Endpoint 2: Simular compra (Aquí es donde la CPU trabajaría duro en Black Friday)
app.post('/api/comprar', (req, res) => {
    const { id, cantidad } = req.body;
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    if (producto.stock >= cantidad) {
        producto.stock -= cantidad;
        
        // Simulación de carga de procesamiento pesado (Estresamos la CPU un poco)
        let cont = 0;
        for (let i = 0; i < 1e6; i++) { cont++; } 

        return res.json({ 
            mensaje: "¡Compra exitosa!", 
            producto: producto.nombre, 
            stockRestante: producto.stock,
            instanciaServidor: process.env.WEBSITE_INSTANCE_ID || "Servidor Local Localhost" 
        });
    } else {
        return res.status(400).json({ error: "No hay suficiente stock para el evento." });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor de Retail corriendo en el puerto ${PORT}`);
});