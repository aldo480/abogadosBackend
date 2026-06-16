const { Router } = require('express');
const router = Router();
const {  
    validateName,
    validateEmail,
    validatePassword 
} = require('../utils/validationDates')

const { register, login, lawyers, getUser, verifyToken, recoverPassword, updatePassword, verifyTokenPassword } = require('../controllers/authControllers')

router.post('/register', register);
router.post('/login', login);

router.get('/lawyers', lawyers);
router.get('/:id', getUser);

router.post('/verify', verifyToken);
// mensaje para enviar al correo de recuperacion
router.post('/recover', recoverPassword);
//cambio de contraseña
router.post('/recover/confirm', updatePassword);
//validacion para mostrar la pagina 
router.post('/token/confirm', verifyTokenPassword);

router.post('/valid/data', (req, res) => {
    const { password = null, email = null, name = null } = req.body;
    if (password) {
        const estado = validatePassword(password)
        if(estado.estado==='error') return res.status(200).json({ estado: estado.estado, mensaje: estado.mensaje});
        return res.status(200).json({ estado: estado.estado, mensaje: estado.mensaje});
    };
    if (email) {
        const estado = validateEmail(email)
        if(estado.estado==='error') return res.status(200).json({ estado: estado.estado, mensaje: estado.mensaje});
        return res.status(200).json({ estado: estado.estado, mensaje: estado.mensaje});
    };
    if (name) {
        const estado = validateName(name)
        if(estado.estado==='error') return res.status(200).json({ estado: estado.estado, mensaje: estado.mensaje});
        return res.status(200).json({ estado: estado.estado, mensaje: estado.mensaje});
    };
})
module.exports = router;