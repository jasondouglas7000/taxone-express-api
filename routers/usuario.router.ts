import express from 'express';
let usuario = express.Router();
import { post } from '../controllers/usuario.controller.ts';

usuario.post("/", post );

export default usuario;
