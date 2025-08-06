const mongoose = require("mongoose");

const url =  `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cursonodejsdicasparadev.dvyjnwk.mongodb.net/?retryWrites=true&w=majority&appName=CursoNodeJsDicasparadevs`;

const connectToDatabase = async () => {
  try {
    await mongoose.connect(url);
    console.log("Conectado ao MongoDB!");
  } catch (error) {
    console.error("Erro ao conectar ao MongoDb: ", error);
  }
};


module.exports= connectToDatabase