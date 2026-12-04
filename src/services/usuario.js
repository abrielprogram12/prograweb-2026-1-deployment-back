import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

import repository from '../repositories/usuario.js';
import { JWT_SECRET } from '../middleware/auth.js';

const generarToken = (id, nombre, correo, rol) => {
    return jwt.sign({ id, nombre, correo, rol }, JWT_SECRET, { expiresIn: '7d' });
};

const sanitize = (usuario) => {
    const plain = usuario.get ? usuario.get({ plain: true }) : usuario;
    const { password, ...rest } = plain;
    return rest;
};

const registrar = async ({ nombre, correo, password }) => {
    if (!nombre || !correo || !password) {
        return { success: false, message: 'Proporcione nombre, correo y password.' };
    }

    if (await repository.findByCorreo(correo)) {
        return { success: false, message: 'Ya existe un usuario con ese correo.' };
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const nuevoUsuario = await repository.create({
        nombre,
        correo,
        password: hashedPassword,
        rol: 'usuario'
    });

    if (!nuevoUsuario) {
        return { success: false, message: 'No se pudo crear el usuario.' };
    }

    const token = generarToken(nuevoUsuario.id, nuevoUsuario.nombre, nuevoUsuario.correo, nuevoUsuario.rol);

    return {
        success: true,
        message: 'Usuario creado exitosamente',
        token,
        usuario: sanitize(nuevoUsuario)
    };
};

const login = async ({ correo, password }) => {
    if (!correo || !password) {
        return { success: false, message: 'Correo o password incorrectos.' };
    }

    const usr = await repository.findByCorreo(correo);
    if (!usr) {
        return { success: false, message: 'Correo o password incorrectos.' };
    }

    const isPasswordValid = await bcrypt.compare(password, usr.password);
    if (!isPasswordValid) {
        return { success: false, message: 'Correo o password incorrectos.' };
    }

    const token = generarToken(usr.id, usr.nombre, usr.correo, usr.rol);

    return {
        success: true,
        message: 'Inicio de sesión exitoso',
        token,
        usuario: sanitize(usr)
    };
};

const contarAciertos = (predicciones = []) => {
    let aciertos = 0;
    let resueltas = 0;
    for (const pred of predicciones) {
        const real = pred.partido?.marcadorReal;
        if (!real) continue;
        resueltas += 1;
        if (
            parseInt(pred.marcadorPredicho.equipo1) === parseInt(real.equipo1) &&
            parseInt(pred.marcadorPredicho.equipo2) === parseInt(real.equipo2)
        ) {
            aciertos += 1;
        }
    }
    return { totalPredicciones: predicciones.length, resueltas, aciertos };
};

const listarUsuariosConAciertos = async () => {
    const usuarios = await repository.findAllConPredicciones();
    return usuarios.map((u) => {
        const { predicciones, ...resto } = u.get({ plain: true });
        const { password, ...usuario } = resto;
        return { ...usuario, ...contarAciertos(predicciones) };
    });
};

const usuarioService = { registrar, login, listarUsuariosConAciertos };

export default usuarioService;
