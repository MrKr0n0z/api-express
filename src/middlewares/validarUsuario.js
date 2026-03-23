// src/middlewares/validarUsuario.js
function validarUsuario(req, res, next) {
	const { nombre, numero_control } = req.body;
	const esPost = req.method === 'POST';

	if (esPost && (!nombre || !numero_control)) {
		return res.status(400).json({
			exito: false,
			mensaje: 'nombre y numero_control son obligatorios',
		});
	}

	if (!esPost && nombre === undefined && numero_control === undefined) {
		return res.status(400).json({
			exito: false,
			mensaje: 'Debes enviar nombre y/o numero_control',
		});
	}

	if (nombre !== undefined && (typeof nombre !== 'string' || !nombre.trim())) {
		return res.status(400).json({
			exito: false,
			mensaje: 'nombre debe ser texto no vacio',
		});
	}

	if (
		numero_control !== undefined &&
		(typeof numero_control !== 'string' || !numero_control.trim())
	) {
		return res.status(400).json({
			exito: false,
			mensaje: 'numero_control debe ser texto no vacio',
		});
	}

	next();
}

module.exports = validarUsuario;
