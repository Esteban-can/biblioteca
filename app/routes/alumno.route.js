module.exports = app => {
    const alumnos = require("../controllers/alumno.controller.js");
    var router = require("express").Router();
    // Create a new Client
    router.post("/create/", alumnos.create);
    // Retrieve all Client
    router.get("/", alumnos.findAll);
    // Retrieve a single Client with id
    router.get("/:id", alumnos.findOne);
    // Update a Client with id
    router.put("/update/:id", alumnos.update);
    // Delete a Client with id
    router.delete("/delete/:id", alumnos.delete);
    // Delete all Cliente
    router.delete("/delete/", alumnos.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/cliente/
    app.use("/api/alum", router);
};