const { PrismaClient } = require('../generated/prisma/client');
const prisma = new PrismaClient();
// Mensajes de Gmail
const { updateStatusConfirm } = require('../utils/gmail/confirmAppointment')
const { updateStatusCanceled } = require('../utils/gmail/canceledAppointment')
const { messageCreateAppointment } = require('../utils/gmail/createAppointment')
// validation
const { isLawyerAvailable } = require('../utils/validationAppointment')

const appointmentCreate = async (appointmentData) => {
try {  const {clientId, lawyerId, date, duration = 60 } = appointmentData;
  
  const clientNumID = parseInt(clientId)
  const numericLawyerId = parseInt(lawyerId);
  // 1. Verificar disponibilidad del abogado
  const available = await isLawyerAvailable(numericLawyerId, date, duration);
  
  if (!available) {
    throw new Error('El abogado no está disponible en ese horario');
  }
  // 2. Crear la cita
  const appointment = await prisma.appointment.create({
    data: {
      title: appointmentData.title,
      description: appointmentData.description,
      date: new Date(date),
      duration: parseInt(duration),
      status: 'PENDING',
      clientId: clientNumID,
      lawyerId: numericLawyerId
    },
    include: {
      client: {
        select: { id: true, name: true, email: true }
      },
      lawyer: {
        select: { id: true, name: true, email: true }
      }
    }
  });
  // mandar mensaje
  const client = await prisma.user.findUnique({
      where: { id: clientNumID },
    });
  const lawyer = await prisma.user.findUnique({
      where: { id: numericLawyerId },
    });
  await messageCreateAppointment(lawyer.email, appointment, client);
  console.log(appointment)
  return appointment
} catch (err) {
  console.log('error:', err)
}
};
const getAllAppointments = async (id) => {

  const appointment = await prisma.appointment.findMany({
    where: {
      lawyerId: parseInt(id)
    }
  })
  return appointment;
}
const updateAppointmentStatus = async (id, status) => {
  try { 
    const updatedAppointment = await prisma.appointment.update({
      where: { id: id },
      data: { status: status },
    });
    const client = await prisma.user.findUnique({
      where: { id: updatedAppointment.clientId },
    });
    const lawyer = await prisma.user.findUnique({
      where: { id: updatedAppointment.lawyerId },
    });
    const groupEmail = {
      date: updatedAppointment.date,
      duration: updatedAppointment.duration,
      title: updatedAppointment.title,
      description: updatedAppointment.description,
      lawyerName: lawyer.name,
      clientName: client.name
    }
    if (status === 'CONFIRMED') {
      await updateStatusConfirm(lawyer.email, groupEmail);
      await updateStatusConfirm(client.email, groupEmail);
    }
    if (status === 'CANCELLED') {
      await updateStatusCanceled(lawyer.email, groupEmail);
      await updateStatusCanceled(client.email, groupEmail);
    }
    console.log('Cita actualizada:', updatedAppointment);
    return updatedAppointment;
  } catch (error) {
    throw new Error('Error updating appointment status');
  }
} 

module.exports = { appointmentCreate,  getAllAppointments, updateAppointmentStatus };