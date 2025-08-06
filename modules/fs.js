const { error } = require("console");
const fs = require("fs");
const path = require("path");

//Criar uma pasta
// fs.mkdir(path.join(__dirname,"/test"),(error)=>{
//     if(error){
//         return    console.log("Error"+error.message());
//     }

//     console.log("Pasta Criada com sucesso");
// })

//Criar Arquivo
fs.writeFile(
  path.join(__dirname, "test", "/test.txt"),
  "Hello node! ",
  (error) => {
    if (error) {
      return console.log(error);
    }
    console.log("Arquivo criado com sucesso");
    //Adicionar à um arquivo

fs.appendFile(path.join(__dirname, "test" ,"/test.txt"), "Hello world!", (error)=>{
    if(error){
        return console.log("Erro: " + error.message());
    }
    console.log("Arquivo Criado com Sucesso");
})
//Ler arquivo

fs.readFile(path.join(__dirname,'/test','/test.txt'),'utf-8',(error,data)=>{
    if(error){
        return console.log("Erro: "+ error.message );
    }
    console.log(data);
})

  }
);


