const { sendVerificationEmail } = require('./src/utils/sendVerificationEmail');
const {updateAppointmentStatus} = require('./src/utils/updateAppointment');
async function main() {
    try {
        await updateAppointmentStatus('aldosfr21@gmail.com', 'CONFIRMED');
        console.log('✅ Email enviado correctamente');
    } catch (error) {
        console.error('❌ Error enviando email:', error);
    }
}

// Ejecutar la función
main();