const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const app = express();
const PORT = 4000;
const SECRET_KEY = "mi_clave_secreta_super_segura";

app.use(express.json());

// Conexión a MongoDB (Asegúrate de tener MongoDB corriendo localmente)
mongoose.connect('mongodb://localhost:27017/lab_rendimiento')
    .then(() => console.log("Conectado a MongoDB"))
    .catch(err => console.error("Error de conexión a MongoDB:", err));

// Esquema de usuario simple
const UserSchema = new mongoose.Schema({ email: String });
const User = mongoose.model('User', UserSchema);

// Endpoint: Registro (POST)
app.post('/api/register', async (req, res) => {
    try {
        const newUser = new User({ email: req.body.email });
        await newUser.save();
        res.status(201).json({ message: "Usuario creado" });
    } catch (error) { res.status(500).send("Error"); }
});

// Endpoint: Login para obtener JWT (POST)
app.post('/api/login', (req, res) => {
    const { email } = req.body;
    const token = jwt.sign({ email }, SECRET_KEY, { expiresIn: '1h' });
    res.status(200).json({ token });
});

// Endpoint Protegido: Obtener perfil (GET) [cite: 12]
app.get('/api/profile', (req, res) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(401).send("Acceso denegado");
    
    try {
        const verified = jwt.verify(token, SECRET_KEY);
        res.status(200).json({ message: "Acceso concedido", user: verified });
    } catch (err) { res.status(400).send("Token inválido"); }
});

app.listen(PORT, () => console.log(`Backend completo en http://localhost:${PORT}`));