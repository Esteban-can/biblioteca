const db = require("../models");
const Alumno = db.alumnos; 
const Op = db.Sequelize.Op;


exports.create = (req, res) => {
    if (!req.body.nombre) {
        return res.status(400).send({
            message: "El nombre no puede estar vacío"
        });
    }

    const alumno = {
        nombre: req.body.nombre,
        carnet: req.body.carnet,
        correo: req.body.correo,
        
    };

    Alumno.create(alumno)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el alumno."
            });
        });
};

// Obtener todos los libros (opcional: buscar por título)
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    const condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Alumno.findAll({ where: condition })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al obtener los alumnos."
            });
        });
};

// Obtener un libro por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Alumno.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({ message: `No se encontró el alumno con id=${id}` });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al obtener el alumno con id=" + id
            });
        });
};

// Actualizar un libro por ID
exports.update = (req, res) => {
    const id = req.params.id;

    Alumno.update(req.body, { where: { id: id } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Alumno actualizado correctamente." });
            } else {
                res.send({
                    message: `No se pudo actualizar el alumno con id=${id}. Tal vez no fue encontrado o el cuerpo está vacío.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el alumno con id=" + id
            });
        });
};

// Eliminar un libro por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Alumno.destroy({ where: { id: id } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Alumno eliminado correctamente." });
            } else {
                res.send({
                    message: `No se pudo eliminar el alumno id=${id}. Tal vez no fue encontrado.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar el alumno con id=" + id
            });
        });
};

// Eliminar todos los libros
exports.deleteAll = (req, res) => {
    Alumno.destroy({ where: {}, truncate: false })
        .then(nums => {
            res.send({ message: `${nums} alumnos fueron eliminados correctamente.` });
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al eliminar todos los alumnos."
            });
        });
};



