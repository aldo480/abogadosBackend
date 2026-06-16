const { appointmentCreate, getAllAppointments, updateAppointmentStatus } = require('../services/appointmentService');
const { isLawyerAvailable } = require('../utils/validationAppointment');

const createAppointment = async (req, res) => {
  try {
       console.log(req.body);
      const newAppointment = await appointmentCreate(req.body);
       res.status(200).json({
        success: true,
        message: 'Cita creandose',
       });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
}
const availabilityAppointment = async (req, res) => {
    try {
    const { lawyerId, date, duration } = req.query;
    console.log(req.query);
    const available = await isLawyerAvailable(
      parseInt(lawyerId),
      new Date(date),
      parseInt(duration)
    );
    console.log(available);
    res.json({ available });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
const seeAppointment = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    // Here you would typically fetch the appointment details from the database
    // For demonstration, we'll just return a placeholder response
    const appointments = await getAllAppointments(id); // Assuming this function fetches all appointments
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
const updateStatus = async (req, res) => {
  try { 
    const id = req.params.id;
    const {status} = req.body;
    const idNumber = parseInt(id)
    console.log(`appintment id: ${idNumber}, status: ${status}`); 
    const response = await updateAppointmentStatus(idNumber, status);
  res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ error: 'aqui fue un error' });
  }
}

module.exports = {
  createAppointment, 
  availabilityAppointment, 
  seeAppointment,
  updateStatus
};