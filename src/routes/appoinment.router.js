const { Router } = require('express');
const router = Router();

const { 
    createAppointment, 
    availabilityAppointment, 
    seeAppointment,
    updateStatus
} = require('../controllers/appointmentControllers');

router.post('/create', createAppointment);
router.get('/availability', availabilityAppointment);
router.get('/see/:id', seeAppointment);
router.put('/update/:id', updateStatus);


module.exports = router;