import { Request,Response } from "express";
import { StreamModel } from "../modelsNOSQL/Streams";
import AbstractController from "./AbstractController";

export default class StreamController extends AbstractController{
    private static _instance:StreamController;
    public static get instance():StreamController{
        return this._instance || 
        (this._instance = new this("Stream"));
    }
    //Metodo de instancia
    protected initRoutes(): void {
        this.router.get('/listarStreams',
            this.getListarStreams.bind(this));
        this.router.post('/crearStream',
            this.postCrearStream.bind(this));    
    }

    private async getListarStreams(req:Request,res:Response):Promise<void>{
        //SELECT
        try{
            const streams = await StreamModel.find().sort({createdAt:-1});
            res.status(200).json(streams);
        }catch(err){
            console.log(err);
            res.status(500).json(err)
        }
        
    }
    private async postCrearStream(req:Request,res:Response):Promise<void>{
        //CREATE
        try{
            console.log(req.body);
            await StreamModel.create(req.body);
            res.status(200).json({message:"Registro de proyecto exitoso"});
        }catch(err){
            console.log(err);
            res.status(500).json(err)
        }
    }

}