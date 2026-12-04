import prediccionRepo from '../repositories/prediccion.js';
import partidoRepo from '../repositories/partido.js';
import { toApi as partidoToApi } from './partido.js';

const calcularAcierto = (prediccion, marcadorReal) => {
    if (!marcadorReal) return null;
    return (
        parseInt(prediccion.equipo1) === parseInt(marcadorReal.equipo1) &&
        parseInt(prediccion.equipo2) === parseInt(marcadorReal.equipo2)
    );
};

// La predicción ya llega con su partido (include de Sequelize, ver models/relaciones.js)
const enriquecer = (prediccion) => {
    const plain = prediccion.get ? prediccion.get({ plain: true }) : prediccion;
    const partido = partidoToApi(plain.partido);
    return {
        ...plain,
        partido,
        acerto: calcularAcierto(plain.marcadorPredicho, partido?.marcadorReal)
    };
};

const listarPorUsuario = async (usuarioId) => {
    const predicciones = await prediccionRepo.findByUsuario(usuarioId);
    return predicciones.map(enriquecer);
};

const obtenerDeUsuarioParaPartido = async (usuarioId, partidoId) => {
    const prediccion = await prediccionRepo.findByUsuarioAndPartido(usuarioId, partidoId);
    return prediccion ? enriquecer(prediccion) : null;
};

const crearOActualizar = async (usuarioId, partidoId, marcadorPredicho) => {
    if (
        marcadorPredicho?.equipo1 === undefined ||
        marcadorPredicho?.equipo2 === undefined
    ) {
        return { success: false, message: 'Debes enviar el marcador (equipo1, equipo2).' };
    }

    const partido = await partidoRepo.findOne(partidoId);
    if (!partido) {
        return { success: false, message: 'Partido no encontrado.' };
    }

    const marcadorLimpio = {
        equipo1: parseInt(marcadorPredicho.equipo1),
        equipo2: parseInt(marcadorPredicho.equipo2)
    };

    let prediccion = await prediccionRepo.findByUsuarioAndPartido(usuarioId, partidoId);

    if (prediccion) {
        prediccion.marcadorPredicho = marcadorLimpio;
        await prediccion.save();
    } else {
        await prediccionRepo.create({
            usuarioId: parseInt(usuarioId),
            partidoId: parseInt(partidoId),
            marcadorPredicho: marcadorLimpio
        });
        prediccion = await prediccionRepo.findByUsuarioAndPartido(usuarioId, partidoId);
    }

    return {
        success: true,
        message: 'Predicción guardada.',
        prediccion: enriquecer(prediccion)
    };
};

const eliminar = async (usuarioId, prediccionId) => {
    const prediccion = await prediccionRepo.findOne(prediccionId);
    if (!prediccion || prediccion.usuarioId !== parseInt(usuarioId)) {
        return { success: false, message: 'Predicción no encontrada.' };
    }
    await prediccionRepo.remove(prediccionId);
    return { success: true, message: 'Predicción eliminada.' };
};

const prediccionService = {
    listarPorUsuario,
    obtenerDeUsuarioParaPartido,
    crearOActualizar,
    eliminar
};

export default prediccionService;
