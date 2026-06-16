const nodemailer = require('nodemailer');
require('dotenv').config();
// Backend - Enviar email de verificación
const messageCreateAppointment = async (email, appointment, client) => {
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
      subject: 'Informacion de Cita',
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
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
              border-left: 4px solid #ffc107;
          }
          .badge {
              background: #ffc107;
              color: #856404;
              padding: 5px 15px;
              border-radius: 20px;
              font-size: 14px;
              font-weight: bold;
              display: inline-block;
              margin-bottom: 15px;
          }
          .button {
              display: inline-block;
              background: #007bff;
              color: white;
              padding: 12px 30px;
              text-decoration: none;
              border-radius: 5px;
              margin: 15px 0;
          }
          .client-info {
              background: #e7f3ff;
              padding: 15px;
              border-radius: 8px;
              margin: 15px 0;
          }
          .footer {
              text-align: center;
              margin-top: 30px;
              color: #666;
              font-size: 14px;
          }
          .info-item {
              margin: 8px 0;
              display: flex;
          }
          .info-item strong {
              min-width: 120px;
              display: inline-block;
          }
          .actions {
              display: flex;
              gap: 10px;
              margin: 20px 0;
              flex-wrap: wrap;
          }
      </style>
    </head>
    <body>
      <div class="header">
          <h1>📅 Nueva Cita Solicitada</h1>
          <p>Sistema de Gestión de Abogados</p>
      </div>
      
      <div class="content">
          <div class="badge">PENDIENTE DE CONFIRMACIÓN</div>
          
          <p>Un cliente ha solicitado una nueva cita contigo. Por favor revisa los detalles y confirma la disponibilidad.</p>
          
          <div class="client-info">
              <h3>👤 Información del Cliente</h3>
              <div class="info-item">
                  <strong>Nombre:</strong>
                  <span>${client.name}</span>
              </div>
              <div class="info-item">
                  <strong>Email:</strong>
                  <span>${client.email}</span>
              </div>
              ${client.phone ? `
              <div class="info-item">
                  <strong>Teléfono:</strong>
                  <span>${client.phone}</span>
              </div>
              ` : ''}
          </div>
          
          <div class="appointment-details">
              <h3>📋 Detalles de la Cita Solicitada</h3>
              <div class="info-item">
                  <strong>📅 Fecha y Hora:</strong>
                  <span>${appointment.date}</span>
              </div>
              <div class="info-item">
                  <strong>⏱️ Duración:</strong>
                  <span>${appointment.duration} minutos</span>
              </div>
              <div class="info-item">
                  <strong>📝 Asunto:</strong>
                  <span>${appointment.title}</span>
              </div>
              ${appointment.description ? `
              <div class="info-item">
                  <strong>📄 Descripción:</strong>
                  <span>${appointment.description}</span>
              </div>
              ` : ''}
          </div>

          <div class="actions">
              <a href="http://localhost:5173/citas/ver" class="button" style="background: #28a745;">
                  ✅ Confirmar Cita
              </a>
              <a href="http://localhost:5173/citas/ver" class="button" style="background: #dc3545;">
                  ❌ Rechazar Cita
              </a>
              <a href="http://localhost:5173/citas/ver" class="button" style="background: #6c757d;">
                  📋 Ver Todas las Citas
              </a>
          </div>

          <p><strong>💡 Acciones Recomendadas:</strong></p>
          <ul>
              <li>Confirma la cita si la hora te parece adecuada</li>
              <li>Rechaza si tienes un conflicto de horario</li>
              <li>Contacta al cliente si necesitas más información</li>
              <li>Revisa tu calendario para evitar solapamientos</li>
          </ul>
          
          <p><em>Recuerda que el cliente será notificado automáticamente una vez confirmes o rechaces la cita.</em></p>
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

module.exports = { messageCreateAppointment };