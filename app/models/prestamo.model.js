module.exports = (sequelize, Sequelize) => {
   const Prestamo = sequelize.define("prestamo", {
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true, 
            autoIncrement: true,
        },
        libroId: {
            type: Sequelize.INTEGER
        },
        estudianteId: {
            type: Sequelize.INTEGER
        },
        fechaPrestamo: {
            type: Sequelize.DATE
        },
        fechaDevolucion: {
            type: Sequelize.DATE,
            allowNull: true // Permitir que sea nulo si aún no se ha devuelto
        }
    });
    return Prestamo;
};
