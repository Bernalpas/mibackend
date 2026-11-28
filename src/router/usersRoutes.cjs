
//Importamos express y utilizamos su enrutador
const express = require('express');
const router = express.Router();

//Importamos el controlador de usuarios
const { userRegister } = require('../controllers/userController.cjs');

//responde a la ruta /user


// enviamos a la req al controlador
router.post('/register', userRegister);











//Exportamos el router
module.exports = router;