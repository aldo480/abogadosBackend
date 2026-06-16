const nodemailer = require('nodemailer');
require('dotenv').config();
// Backend - Enviar email de verificación
const recoverEmail = async (user, token) => {
  try { 

// Configurar el transporter (debes tener esto en tu archivo)
const transporter = nodemailer.createTransport({
    service: 'gmail', // o 'hotmail', 'yahoo', etc.
    auth: {
        user: process.env.EMAIL_USER, // Tu email
        pass: process.env.EMAIL_PASS  // Tu contraseña de aplicación
    }
});
  const verificationLink = `http://localhost:5173/login/recover/confirm?token=${token}`;

    // Configurar el email
    const mailOptions = {
      from: '"Sistema de Abogados" <no-reply@abogados.com>',
      to: user.email,
      subject: 'Restablecer Contraseña',
      html: ` 
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
      <h1>🔐 Restablecer Contraseña</h1>
    </div>
    
    <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
      <h2>¡Hola ${user.name}!</h2>
      <p>Para restablecer tu contraseña, haz clic en el siguiente enlace:</p>
      
      <div style="text-align: center; margin: 25px 0;">
        <a href="${verificationLink}" style="background: #667eea; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; display: inline-block;">
          Restablecer Contraseña
        </a>
      </div>
      
      <p style="color: #666; font-size: 14px;">
        Si no solicitaste este cambio, ignora este mensaje.
      </p>
    </div>
  </div>
  `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Email de verificación enviado a: ${user.email}`);

  } catch (error) {
    console.error('❌ Error enviando email:', error);
    throw new Error('Error al enviar el email de verificación');
  }
};

module.exports = { recoverEmail };