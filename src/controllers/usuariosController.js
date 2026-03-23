const supabase = require('../config/supabase');

const construirPayload = (body) => {
    const payload = {};
    if (body.nombre !== undefined) payload.nombre = body.nombre;
    if (body.numero_control !== undefined) payload.numero_control = body.numero_control;
    return payload;
};

// GET - Listar todos
const listarUsuarios = async (req, res) => {
    const { data, error } = await supabase.from('practica').select('*'); // Apuntamos a 'practica' en lugar de 'usuarios'
    if (error) return res.status(500).json({ mensaje: error.message }); 
    res.json(data); 
};

// GET - Obtener por ID
const obtenerUsuario = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ mensaje: 'ID inválido' });
    }

    const { data, error } = await supabase
        .from('practica')
        .select('*') 
        .eq('id', id) 
        .single(); 

    if (error) return res.status(404).json({ mensaje: 'No encontrado' }); 
    res.json(data); 
};

// POST - Crear registro
const crearUsuario = async (req, res) => {
    const payload = construirPayload(req.body);
    
    const { data, error } = await supabase
        .from('practica')
        .insert([payload])
        .select()
        .single(); 

    if (error) return res.status(500).json({ mensaje: error.message });
    res.status(201).json(data); 
};

// PUT - Actualizar registro
const actualizarUsuario = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ mensaje: 'ID inválido' });
    }

    const payload = construirPayload(req.body);
    if (Object.keys(payload).length === 0) {
        return res.status(400).json({ mensaje: 'No hay campos válidos para actualizar' });
    }

    const { data, error } = await supabase
        .from('practica')
        .update(payload)
        .eq('id', id)
        .select()
        .single(); 

    if (error) return res.status(500).json({ mensaje: error.message }); 
    res.json(data); 
};

// DELETE - Eliminar registro
const eliminarUsuario = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ mensaje: 'ID inválido' });
    }

    const { error } = await supabase
        .from('practica')
        .delete() 
        .eq('id', id); 

    if (error) return res.status(500).json({ mensaje: error.message });
    res.json({ mensaje: 'Eliminado' });
};

module.exports = {
    listarUsuarios,
    obtenerUsuario,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
}; 