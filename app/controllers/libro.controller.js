const db = require("../models");
const Libro = db.libros; 
const Op = db.Sequelize.Op;


exports.create = (req, res) => {
    if (!req.body.titulo) {
        return res.status(400).send({
            message: "El título no puede estar vacío"
        });
    }

    const libro = {
        titulo: req.body.titulo,
        autor: req.body.autor,
        anioPublicacion: req.body.anioPublicacion,
        genero: req.body.genero,
        disponible: req.body.disponible !== undefined ? req.body.disponible : true
    };

    Libro.create(libro)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el libro."
            });
        });
};

// Obtener todos los libros (opcional: buscar por título)
exports.findAll = (req, res) => {
    const titulo = req.query.titulo;
    const condition = titulo ? { titulo: { [Op.iLike]: `%${titulo}%` } } : null;

    Libro.findAll({ where: condition })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al obtener los libros."
            });
        });
};

// Obtener un libro por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Libro.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({ message: `No se encontró el libro con id=${id}` });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al obtener el libro con id=" + id
            });
        });
};

// Actualizar un libro por ID
exports.update = (req, res) => {
    const id = req.params.id;

    Libro.update(req.body, { where: { id: id } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Libro actualizado correctamente." });
            } else {
                res.send({
                    message: `No se pudo actualizar el libro con id=${id}. Tal vez no fue encontrado o el cuerpo está vacío.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el libro con id=" + id
            });
        });
};

// Eliminar un libro por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Libro.destroy({ where: { id: id } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Libro eliminado correctamente." });
            } else {
                res.send({
                    message: `No se pudo eliminar el libro con id=${id}. Tal vez no fue encontrado.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar el libro con id=" + id
            });
        });
};

// Eliminar todos los libros
exports.deleteAll = (req, res) => {
    Libro.destroy({ where: {}, truncate: false })
        .then(nums => {
            res.send({ message: `${nums} libros fueron eliminados correctamente.` });
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al eliminar todos los libros."
            });
        });
};

// Buscar todos los libros disponibles
exports.findAllDisponibles = (req, res) => {
    Libro.findAll({ where: { disponible: true } })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al obtener los libros disponibles."
            });
        });
};
