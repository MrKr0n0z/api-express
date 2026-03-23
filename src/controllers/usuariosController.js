const supabase = require('../config/supabase'); // Importamos la conexión real [cite: 271]

// GET - Listar todos
const listarUsuarios = async (req, res) => {
    const { data, error } = await supabase.from('practica').select('*'); // Apuntamos a 'practica' en lugar de 'usuarios'
    if (error) return res.status(500).json({ mensaje: error.message }); 
    res.json(data); 
};

// GET - Obtener por ID
const obtenerUsuario = async (req, res) => {
    const { data, error } = await supabase
        .from('practica')
        .select('*') 
        .eq('id', req.params.id) 
        .single(); 

    if (error) return res.status(404).json({ mensaje: 'No encontrado' }); 
    res.json(data); 
};

// POST - Crear registro
const crearUsuario = async (req, res) => {
    // Aquí cambiamos email/edad por numero_control según tu base de datos
    const { nombre, numero_control } = req.body; 
    
    const { data, error } = await supabase
        .from('practica')
        .insert([{ nombre, numero_control }]); 

    if (error) return res.status(500).json({ mensaje: error.message });
    res.status(201).json(data); 
};

// PUT - Actualizar registro
const actualizarUsuario = async (req, res) => {
    const { data, error } = await supabase
        .from('practica')
        .update(req.body) 
        .eq('id', req.params.id); 

    if (error) return res.status(500).json({ mensaje: error.message }); 
    res.json(data); 
};

// DELETE - Eliminar registro
const eliminarUsuario = async (req, res) => {
    const { error } = await supabase
        .from('practica')
        .delete() 
        .eq('id', req.params.id); 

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