module.exports = app => {
    const prestamos = require("../controllers/prestamo.controller.js");
    const router = require("express").Router();

    // Crear un nuevo préstamo
    router.post("/create", prestamos.create);

    // Obtener todos los préstamos (opcional: ?estudianteId=1)
    router.get("/", prestamos.findAll);

    // Obtener un préstamo por ID
    router.get("/:id", prestamos.findOne);

    // Actualizar un préstamo por ID
    router.put("/update/:id", prestamos.update);

    // Eliminar un préstamo por ID
    router.delete("/delete/:id", prestamos.delete);

    // Eliminar todos los préstamos
    router.delete("/delete/", prestamos.deleteAll);

    // Agrupar las rutas bajo /api/prestamos
    app.use("/api/presta", router);
};
