import {modelOptions, prop, getModelForClass} from "@typegoose/typegoose";
import { model } from "mongoose";

modelOptions({
    schemaOptions:{
        collection:'streams',
        timestamps:false
    }
})

export class Stream{
    @prop({required:true})
    public streamer_id!:number;
    @prop({required:true})
    public espectadores_pico!:number;
    @prop({required:true,trim:true})
    public categoria_juego!:string;
}

export const StreamModel = getModelForClass(Stream);