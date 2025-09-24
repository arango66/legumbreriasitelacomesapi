const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const datos = express();
const PORT = 5656;

//midellware
datos.use(cors());
datos.use(express.json());
datos.use(express.urlencoded({ extended: true }));

// rutas
datos.get('/admin/pruductos/mostrarTodo', (req, res) => {
    const filepath = path.join(__dirname, 'bd.json');
    fs.readFile(filepath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error al leer el archivo:', err);
            return res.status(500).json({ error: 'Error al leer el archivo' });
}
        try {
            const jsonData = JSON.parse(data);
            res.json(jsonData);
        } catch (parseErr) {
            console.error('Error al parsear JSON:', parseErr);
            res.status(500).json({ error: 'Error al parsear JSON' });
        }
        
    })

});
datos.get('/', (req, res) => {
    res.send('bienvenido a la API de legumbreria si te la comes');
});

datos.get('/admin/productos/:nombres', (req, res) => {
    const nombreProducto = req.params.nombres.toLowerCase();
    const filepath = path.join(__dirname, 'bd.json');
    fs.readFile(filepath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error al leer el archivo:', err);
            return res.status(500).json({ error: 'Error al leer el archivo' });
        } try {
            const jsonData = JSON.parse(data);
            const producto = jsonData.find(item => item.descripcion.toLowerCase() === nombreProducto);
            if (producto) {
                res.json(producto);
            } else {
                res.status(404).json({ message: 'Producto no encontrado' });
            }
        } catch (parseErr) {
            console.error('Error al parsear JSON:', parseErr);
            res.status(500).json({ error: 'Error al parsear JSON' });
        }
    });
});

datos.post('/admin/productos/crear', (req, res) => {
    const nuevoProducto = req.body;
    const filepath = path.join(__dirname, 'bd.json');
    fs.readFile(filepath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error al leer el archivo:', err);
            return res.status(500).json({ error: 'Error al leer el archivo' });
        } try {
            const jsonData = JSON.parse(data);
            jsonData.push(nuevoProducto);
            fs.writeFile(filepath, JSON.stringify(jsonData, null, 3), (writeErr) => {
                if (writeErr) {
                    console.error('Error al escribir en el archivo:', writeErr);
                    return res.status(500).json({ error: 'Error al escribir en el archivo' });
                }
                res.status(201).json({ message: 'Producto creado exitosamente' });
            });
        } catch (parseErr) {
            console.error('Error al parsear JSON:', parseErr);
            res.status(500).json({ error: 'Error al parsear JSON' });
        }
    });
});

//iniciar servidor
datos.listen(PORT, () => {
    console.log(`url principal http://localhost:${PORT}`);
});
