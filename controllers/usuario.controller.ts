import express from 'express';
const { Express, Request, Response} = express;
import { sequelize, Usuario } from '../model/index.model.ts';
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';

const secret = 'WE';

const post = async (req: Request, res: Response) => {
    let usuarioDTO = req.body;
    
    const salt = bcrypt.genSaltSync();
    
    let usuario = await Usuario.findOne({where: {username: usuarioDTO.username}});
    console.log('usuario:' + usuario);
    if (usuario){
        let matchs = bcrypt.compareSync(usuarioDTO.password, usuario.password);
        var token = jwt.sign({ username: usuarioDTO.username }, secret);        
        res.append("Authorization", "Bearer " + token);
        res.send({token: token});
    }else{
        res.status(401);
    }
};

export { post } ;
