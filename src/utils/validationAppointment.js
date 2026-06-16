const { PrismaClient } = require('../generated/prisma/client');
const prisma = new PrismaClient();


const isLawyerAvailable = async (lawyerId, date, duration = 60) => {

  

  const startTime = new Date(date);
  const endTime = new Date(startTime.getTime() + duration * 60000);
  
  const conflictingAppointments = await prisma.appointment.findMany({
    where: {
      lawyerId: lawyerId,
      status: {
        notIn: ['CANCELLED', 'COMPLETED'] // Solo verificar citas activas
      },
      OR: [
        // Cita que empieza durante otra cita
        {
          date: {
            gte: startTime,
            lt: endTime
          }
        },
        // Cita que termina durante otra cita
        {
          date: {
            lt: startTime
          },
          AND: {
            date: {
              gt: new Date(startTime.getTime() - duration * 60000)
            }
          }
        }
      ]
    }
  });
  
  return conflictingAppointments.length === 0;
};

module.exports = { isLawyerAvailable };