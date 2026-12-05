//1. importamos el modelo de usuario
const User = require('../model/userModel.cjs');

// 2. importamos bcrypt para encriptar la contraseña
const bcrypt = require('bcrypt');

//3. Importamos la función enviarMailUser
const enviarMailUser = require('../helpers/sendMail.cjs');

const userRegister = async (req, res) => {

  console.log(req.body);

  // Se puede crear nuevas varibales con la info del body
  const nombre = req.body.name;
  const correo = req.body.email;
  const contraseña = req.body.password;
  const país = req.body.country;
  const términos = req.body.terms;

  // Desestructurar el body: la info del req
  const { name, email, password, country, terms } = req.body;

  // Usar el password para encriptarlo
  //1 Genero la salt
  const saltRounds = 10;
  const salt = bcrypt.genSaltSync(saltRounds);

  console.log('La salt es: ', salt);

  //2. Encripto la contraseña
  const hashPassword = bcrypt.hashSync(password, salt);

  console.log('El password hash es: ', hashPassword);

  //Creamos un objeto del usuario nuevo
  const newUser = new User({
    name,
    email,
    password: hashPassword,
    country,
    terms
  });

  //Guardamos el user en la base de datos
  try{

    // Persist the document to MongoDB:
    // the document is not persisted to MongoDB until you call `save()`.
    await newUser.save();

    // Envío de Mail al user creado: Función en helpers
    await enviarMailUser(name, email);

    if(enviarMailUser){
      console.log('Mail Enviado');  
    }
    else{
      console.log('Mail no enviado');
    }

    res.json({ message: 'Registro exitoso' });

  }catch(err){
    console.log(err);
    res.json({ message: 'Registro fallido' });
  }
  

}



// exportamos los controladores
module.exports = {
  userRegister
}