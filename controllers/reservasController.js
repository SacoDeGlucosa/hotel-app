const db = require('../config/bd');

// ==========================================
// FUNCIÓN 1: CREAR UNA RESERVA (RF-04)
// ==========================================
const crearReserva = (req, res) => {
  // Recibimos estos datos desde el frontend
  const { id_usuario, id_habitacion, fecha_inicio, fecha_fin } = req.body;

  // Validación básica — todos los campos son obligatorios
  if (!id_usuario || !id_habitacion || !fecha_inicio || !fecha_fin) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  // Paso 1: Verificar que la habitación esté disponible en esas fechas
  const sqlDisponibilidad = `
    SELECT * FROM reservas 
    WHERE id_habitacion = ? 
    AND estado = 'confirmada'
    AND (
      (fecha_inicio <= ? AND fecha_fin >= ?)
    )
  `;

  db.query(sqlDisponibilidad, [id_habitacion, fecha_fin, fecha_inicio], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en la base de datos' });

    // Si hay resultados, la habitación ya está ocupada en esas fechas
    if (results.length > 0) {
      return res.status(400).json({ error: 'La habitación no está disponible en esas fechas' });
    }

    // Paso 2: Si está disponible, crear la reserva
    const sqlCrear = `
      INSERT INTO reservas (id_usuario, id_habitacion, fecha_inicio, fecha_fin, estado)
      VALUES (?, ?, ?, ?, 'confirmada')
    `;

    db.query(sqlCrear, [id_usuario, id_habitacion, fecha_inicio, fecha_fin], (err, result) => {
      if (err) return res.status(500).json({ error: 'Error al crear la reserva' });

      // Paso 3: Cambiar el estado de la habitación a 'reservada'
      db.query("UPDATE habitaciones SET estado = 'reservada' WHERE id_habitacion = ?", [id_habitacion]);

      res.status(201).json({
        mensaje: 'Reserva creada exitosamente',
        id_reserva: result.insertId
      });
    });
  });
};

// ==========================================
// FUNCIÓN 2: VER RESERVAS DE UN USUARIO
// ==========================================
const getReservasUsuario = (req, res) => {
  const { id_usuario } = req.params;

  const sql = `
    SELECT r.*, h.tipo, h.precio, h.numero
    FROM reservas r
    JOIN habitaciones h ON r.id_habitacion = h.id_habitacion
    WHERE r.id_usuario = ?
    ORDER BY r.fecha_inicio DESC
  `;

  db.query(sql, [id_usuario], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en la base de datos' });
    res.json(results);
  });
};

module.exports = { crearReserva, getReservasUsuario };