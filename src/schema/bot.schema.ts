import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type BotDocument = Bot & Document

@Schema({timestamps: true, versionKey: false})
export class Bot {

    @Prop({required: true})
    chatId : number

    @Prop()
  firstName: string; 

  @Prop()
  username: string; 

  @Prop({ default: 2 })
currentTable: number;

  @Prop({ default: 0 })
step: number; 

@Prop({ default: 0 })
correctAnswers: number; 
}

export const botSchema = SchemaFactory.createForClass(Bot)