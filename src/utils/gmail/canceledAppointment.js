const nodemailer = require('nodemailer');
require('dotenv').config();
// Backend - Enviar email de verificación
const updateStatusCanceled = async (email, appointment) => {
  try { 

// Configurar el transporter (debes tener esto en tu archivo)
const transporter = nodemailer.createTransport({
    service: 'gmail', // o 'hotmail', 'yahoo', etc.
    auth: {
        user: process.env.EMAIL_USER, // Tu email
        pass: process.env.EMAIL_PASS  // Tu contraseña de aplicación
    }
});
  const verificationLink = `http://localhost:5173`;

    // Configurar el email
    const mailOptions = {
      from: '"Sistema de Abogados" <no-reply@abogados.com>',
      to: email,
      subject: 'Informacion de Cita Confirmada',
      html: `
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
        }
        .content {
            background: #f8f9fa;
            padding: 30px;
            border-radius: 0 0 10px 10px;
        }
        .appointment-details {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border-left: 4px solid #dc3545;
        }
        .badge {
            background: #dc3545;
            color: white;
            padding: 5px 15px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: bold;
            display: inline-block;
            margin-bottom: 15px;
        }
        .button {
            display: inline-block;
            background: #6c757d;
            color: white;
            padding: 12px 30px;
            text-decoration: none;
            border-radius: 5px;
            margin: 15px 0;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            color: #666;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>❌ Cita Cancelada</h1>
        <p>Sistema de Gestión de Abogados</p>
    </div>
    
    <div class="content">
        <div class="badge">CANCELADA</div>
        
        <h2>Estimado/a ${appointment.clientName}</h2>
        <p>Lamentamos informarte que tu cita programada con el abogado <strong>${appointment.lawyerName}</strong> ha sido cancelada.</p>
        
        <div class="appointment-details">
            <h3>📅 Cita Cancelada</h3>
            <p><strong>Abogado:</strong> ${appointment.lawyerName}</p>
            <p><strong>Fecha y Hora:</strong> ${appointment.date}</p>
            <p><strong>Asunto:</strong> ${appointment.title}</p>
            <p><strong>Razón de cancelación:</strong> {{cancellationReason}}</p>
        </div>

        <p><strong>📞 Para reprogramar:</strong></p>
        <p>Puedes contactarnos para programar una nueva cita:</p>
        <ul>
            <li>Teléfono: {{phoneNumber}}</li>
            <li>Email: {{contactEmail}}</li>
            <li>Portal: <a href="{{portalLink}}">Sistema de Abogados</a></li>
        </ul>

        <p>Lamentamos los inconvenientes que esto pueda causarte. Estamos para servirte.</p>
        
        <a href="{{rescheduleLink}}" class="button">🔄 Programar Nueva Cita</a>
    </div>
    
    <div class="footer">
        <p>© 2024 Sistema de Abogados. Todos los derechos reservados.</p>
        <p>Este es un mensaje automático, por favor no respondas a este correo.</p>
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

module.exports = { updateStatusCanceled };