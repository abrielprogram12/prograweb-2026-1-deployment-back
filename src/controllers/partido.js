import partidoService from '../services/partido.js';

const findAll = async (req, res) => {
    try {
        const partidos = await partidoService.listar();
        return res.status(200).json(partidos);
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error inesperado', error: error.message });
    }
};

const findOne = async (req, res) => {
    try {
        const partido = await partidoService.obtener(req.params.id);
        if (!partido) {
            return res.status(404).json({ success: false, message: 'Partido no encontrado.' });
        }
        return res.status(200).json(partido);
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error inesperado', error: error.message });
    }
};

const setMarcadorReal = async (req, res) => {
    try {
        const { equipo1, equipo2 } = req.body;
        const result = await partidoService.registrarMarcadorReal(req.params.id, { equipo1, equipo2 });
        return res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error inesperado', error: error.message });
    }
};

const controller = { findAll, findOne, setMarcadorReal };

export default controller;
