const { db } = require('../services/authenticateService');
const {validateName, validateEmail, validatePassword, } = require('../utils/validationDates')
const { sendVerificationEmail } = require('../utils/sendVerificationEmail');

const register = async (req, res) => {
    try {
       const {password, email, name} = req.body;
       console.log('📨 Datos recibidos en el backend:', { name, email });
       
       // Sanitizar datos antes de validar
       const sanitizedName = name ? name.trim() : '';
       const sanitizedEmail = email ? email.toLowerCase().trim() : '';
       
       // Validar campos
       const validaciones =[
       validateName(sanitizedName),
       validateEmail(sanitizedEmail),
       validatePassword(password)
      ]
      const errores = [];

      for (const validacion of validaciones) {
        if (validacion.estado === "error") {
          errores.push(validacion);
        }
      }
      if (errores.length > 0) {
        return res.status(400).json(errores[0]);
      }

       // Aquí guardarás en la base de datos
      const token = await db.registerUser(name, email, password);
      if (!token) {
        return res.status(500).json({
        estado: "error",
        mensaje: 'Error al crear el usuario en la base de datos'
      });
      }
      // enviar el token si el email existe
        await sendVerificationEmail(email, token);
      // Por ahora solo respondemos éxito
      res.status(200).json({
        estado: "exito",
        mensaje: 'Usuario creandose confirme en el email',
        user: { name, email }
      });
        

      } catch (err) {
        console.error('❌ Error en /api/registro:', err);
        res.status(500).json({
        estado: "error",
        mensaje: 'Error interno del servidor'
      });
  }
}
const login = async (req, res) => {
    // Lógica para el login
    try {
      const {email, password} = req.body;
      console.log('📨 Datos recibidos en el backend:', { email });
      // Aquí iría la lógica para autenticar al usuario
      const { token, user, estado, mensaje } = await db.authenticateUser(email, password);
      // Validacion de datos
      if (estado === "error") return res.status(400).json({estado, mensaje})
      // login exitoso
      return res.status(200).json({
            estado,
            mensaje,
            user: user,      // Datos del usuario
            token: token,    // Token JWT
            expiresIn: '24h' // Tiempo de expiración
            
        });
    } catch (error) {
      console.error('❌ Error en /api/login:', error);
      res.status(500).json({
        estado: "error",
        mensaje: 'Error interno del servidor'
      });
    }
}
const lawyers = async (req, res) => {
    try {
        const lawyersList = await db.getAlllawyers();
        res.status(200).json({
            success: true,
            lawyers: lawyersList
        });
    } catch (error) {
        console.error('❌ Error en /api/lawyers:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
}
const getUser = async (req, res) => {
    // Lógica para obtener datos del usuario autenticado  
  try { 
    const { id } = req.params;
    const userIdNumber = parseInt(id);
    console.log('📨 Buscando usuario con ID:', userIdNumber);
    const user = await db.getUserById(userIdNumber);
    res.status(200).json({
        success: true,
        user: user
    });
  } catch (error) {
    console.error('❌ Error en /api/getUser:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
}
const verifyToken = async (req, res) => {
  try {
    const { token } = req.body
    console.log('📨 Verificando token:', token);
    const {user, isValid} = await db.verifyUserToken(token);
    console.log('✅ Resultado de la verificación:', { isValid, user });
    if (isValid) {
      return res.status(200).json({
        user: user,
        message: 'Token verificado con éxito'
      });
    } else {
      return res.status(401).json({
        user: false,
        message: 'Token inválido'
      });
    }
  } catch (error) {
    console.error('❌ Error en /api/verify:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
}
const recoverPassword = async (req, res) => {
try {  
  console.log(req.body);
  const message = await db.recorver(req.body.email)
  console.log(message)
  res.status(200).json(message)
} catch (err) {
  console.log(err)
}
}
const verifyTokenPassword = async (req, res) => {
  try {
    const {token} = req.body;
    const user = await db.getUserBytoken(token);
    console.log(user)
    if(!user) res.status(200).json({estado: "error", message: "usuario no encontrado" });
    res.status(200).json({estado: user.estado, user: user.message });
  } catch(err) {
    res.status(400).json({estado: "error", message: err });
  }
}
const updatePassword = async (req, res) => {
  try {
    const {token, password} = req.body;
    console.log(token, password)
    const updateUser = await db.updateUser(password, token);
    res.status(200).json({ updateUser });
  } catch(err) {
    console.log("error:", err)
    res.status(200).json({ estado: "error", mensaje: err});
  }
}
module.exports = { register, 
  login, 
  lawyers, 
  getUser, 
  verifyToken, 
  recoverPassword, 
  verifyTokenPassword, 
  updatePassword };