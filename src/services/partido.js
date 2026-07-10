import partidoRepo from '../repositories/partido.js';

// Mapea la fila de BD (pvictoria/pempate/pderrota) al contrato público de la API (probabilidades)
export const toApi = (partido) => {
    if (!partido) return null;
    const plain = partido.get ? partido.get({ plain: true }) : partido;
    const { pvictoria, pempate, pderrota, ...rest } = plain;
    return {
        ...rest,
        probabilidades: {
            victoria: parseFloat(pvictoria),
            empate: parseFloat(pempate),
            derrota: parseFloat(pderrota)
        }
    };
};

const listar = async () => {
    const partidos = await partidoRepo.findAll();
    return (partidos ?? []).map(toApi);
};

const obtener = async (id) => toApi(await partidoRepo.findOne(id));

const registrarMarcadorReal = async (id, marcadorReal) => {
    if (
        marcadorReal?.equipo1 === undefined ||
        marcadorReal?.equipo2 === undefined
    ) {
        return { success: false, message: 'Debes enviar el marcador (equipo1, equipo2).' };
    }

    const partido = await partidoRepo.setMarcadorReal(id, {
        equipo1: parseInt(marcadorReal.equipo1),
        equipo2: parseInt(marcadorReal.equipo2)
    });

    if (!partido) {
        return { success: false, message: 'Partido no encontrado.' };
    }

    return { success: true, message: 'Marcador registrado.', partido: toApi(partido) };
};

const partidoService = { listar, obtener, registrarMarcadorReal };

export default partidoService;
