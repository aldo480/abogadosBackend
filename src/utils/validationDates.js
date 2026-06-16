const validator = require('validator')

const validateName = (name) => {
  console.log('Validando nombre:', name);
  if (!name || name.trim().length === 0) {
    return { estado: "error", mensaje: 'El nombre es requerido' }
  }

  if (name.length < 2) {
    return { estado: "error", mensaje: 'El nombre debe tener al menos 2 caracteres' }
  }

  if (name.length > 50) {
    return { estado: "error", mensaje: 'El nombre no puede exceder 50 caracteres' }
  }

  // Solo letras, espacios y algunos caracteres especiales comunes
  const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'-]+$/;
  if (!nameRegex.test(name)) {
    return { estado: "error", mensaje: 'El nombre contiene caracteres inválidos' }
  }

  return { estado: "exito" }
}

const validateEmail = (email) => {
  if (!email || email.trim().length === 0) {
    return { estado: "error", mensaje: 'El email es requerido' }
  }

  if (!validator.isEmail(email)) {
    return { estado: "error", mensaje: 'Formato de email inválido' }
  }

  // Validar dominio de email
  const domain = email.split('@')[1]
  if (!domain || !validator.isFQDN(domain)) {
    return { estado: "error", mensaje: 'Dominio de email inválido' }
  }

  return { estado: "exito" }
}

const validatePassword = (password) => {
  if (!password || password.length === 0) {
    return { estado: "error", mensaje: 'La contraseña es requerida' }
  }

  if (password.length < 5) {
    return { estado: "error", mensaje: 'La contraseña debe tener al menos 5 caracteres' }
  }

  if (password.length > 100) {
    return { estado: "error", mensaje: 'La contraseña no puede exceder 100 caracteres' }
  }

  // Validar fortaleza de contraseña
  if (!/(?=.*[a-z])/.test(password)) {
    return { estado: "error", mensaje: 'La contraseña debe contener al menos una minúscula' }
  }

  if (!/(?=.*[A-Z])/.test(password)) {
    return { estado: "error", mensaje: 'La contraseña debe contener al menos una mayúscula' }
  }

  // Evitar contraseñas comunes
  const commonPasswords = ['12345678', 'password', 'qwerty123', 'admin123', '123456789']
  if (commonPasswords.includes(password.toLowerCase())) {
    return { estado: "error", mensaje: 'La contraseña es demasiado común' }
  }

  return { estado: "exito" }
}

const validateAll = (name, email, password) => {
  const nameValidation = validateName(name)
  if (!nameValidation.estado) return nameValidation

  const emailValidation = validateEmail(email)
  if (!emailValidation.estado) return emailValidation

  const passwordValidation = validatePassword(password)
  if (!passwordValidation.estado) return passwordValidation

  return { estado: "exito" }
}

module.exports = {
  validateName,
  validateEmail,
  validatePassword,
  validateAll
}