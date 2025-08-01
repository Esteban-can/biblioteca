const db = require("../models");
const Prestamo = db.prestamos;
const Op = db.Sequelize.Op;

// Crear un nuevo préstamo
exports.create = (req, res) => {
    if (!req.body.libroId || !req.body.estudianteId || !req.body.fechaPrestamo) {
        return res.status(400).send({
            message: "Faltan datos obligatorios: libroId, estudianteId o fechaPrestamo"
        });
    }

    const prestamo = {
        libroId: req.body.libroId,
        estudianteId: req.body.estudianteId,
        fechaPrestamo: req.body.fechaPrestamo,
        fechaDevolucion: req.body.fechaDevolucion || null
    };

    Prestamo.create(prestamo)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el préstamo."
            });
        });
};

// Obtener todos los préstamos (opcional: filtrar por estudianteId)
exports.findAll = (req, res) => {
    const estudianteId = req.query.estudianteId;
    const condition = estudianteId ? { estudianteId: estudianteId } : null;

    Prestamo.findAll({ where: condition })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al obtener los préstamos."
            });
        });
};

// Obtener un préstamo por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Prestamo.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({ message: `No se encontró el préstamo con id=${id}` });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al obtener el préstamo con id=" + id
            });
        });
};

// Actualizar un préstamo por ID
exports.update = (req, res) => {
    const id = req.params.id;

    Prestamo.update(req.body, { where: { id: id } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Préstamo actualizado correctamente." });
            } else {
                res.send({
                    message: `No se pudo actualizar el préstamo con id=${id}. Tal vez no fue encontrado o el cuerpo está vacío.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el préstamo con id=" + id
            });
        });
};

// Eliminar un préstamo por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Prestamo.destroy({ where: { id: id } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Préstamo eliminado correctamente." });
            } else {
                res.send({
                    message: `No se pudo eliminar el préstamo con id=${id}. Tal vez no fue encontrado.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar el préstamo con id=" + id
            });
        });
};

// Eliminar todos los préstamos
exports.deleteAll = (req, res) => {
    Prestamo.destroy({ where: {}, truncate: false })
        .then(nums => {
            res.send({ message: `${nums} préstamos fueron eliminados correctamente.` });
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al eliminar todos los préstamos."
            });
        });
};
