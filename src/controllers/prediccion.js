import prediccionService from '../services/prediccion.js';

const listarMias = async (req, res) => {
    try {
        const predicciones = await prediccionService.listarPorUsuario(req.usuario.id);
        return res.status(200).json(predicciones);
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error inesperado', error: error.message });
    }
};

const obtenerParaPartido = async (req, res) => {
    try {
        const prediccion = await prediccionService.obtenerDeUsuarioParaPartido(req.usuario.id, req.params.partidoId);
        if (!prediccion) {
            return res.status(404).json({ success: false, message: 'Sin predicción para este partido.' });
        }
        return res.status(200).json(prediccion);
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error inesperado', error: error.message });
    }
};

const guardar = async (req, res) => {
    try {
        const { partidoId, equipo1, equipo2 } = req.body;
        const result = await prediccionService.crearOActualizar(req.usuario.id, partidoId, { equipo1, equipo2 });
        return res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error inesperado', error: error.message });
    }
};

const eliminar = async (req, res) => {
    try {
        const result = await prediccionService.eliminar(req.usuario.id, req.params.id);
        return res.status(result.success ? 200 : 404).json(result);
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error inesperado', error: error.message });
    }
};

const controller = { listarMias, obtenerParaPartido, guardar, eliminar };

export default controller;
