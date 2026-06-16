const { Router } = require('express');
const router = Router();

const userRouter = require('./user.router');
const appointmentRouter = require('./appoinment.router');

router.use('/user', userRouter);
router.use('/appointment', appointmentRouter);

module.exports = router;