const nodemailer = require('nodemailer');
require('dotenv').config();
// Backend - Enviar email de verificación
const sendVerificationEmail = async (email, verificationToken) => {
  try { 

// Configurar el transporter (debes tener esto en tu archivo)
const transporter = nodemailer.createTransport({
    service: 'gmail', // o 'hotmail', 'yahoo', etc.
    auth: {
        user: process.env.EMAIL_USER, // Tu email
        pass: process.env.EMAIL_PASS  // Tu contraseña de aplicación
    }
});
  const verificationLink = `http://localhost:5173/registro/confirm?token=${verificationToken}`;

    // Configurar el email
    const mailOptions = {
      from: '"Sistema de Abogados" <no-reply@abogados.com>',
      to: email,
      subject: 'Verifica tu cuenta de email',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .button { background: #007bff; color: white; padding: 12px 24px; border: none; border-radius: 5px; text-decoration: none; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>¡Bienvenido al Sistema de Abogados!</h1>
            <p>Haz clic en el siguiente botón para verificar tu cuenta:</p>
            <a href="${verificationLink}" class="button">Verificar Mi Cuenta</a>
            <p>O copia este enlace en tu navegador:</p>
            <p>${verificationLink}</p>
            <p><strong>Este enlace expira en 24 horas.</strong></p>
            <p>Si no solicitaste este registro, ignora este email.</p>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Email de verificación enviado a: ${email}`);

  } catch (error) {
    console.error('❌ Error enviando email:', error);
    throw new Error('Error al enviar el email de verificación');
  }
};

module.exports = { sendVerificationEmail };