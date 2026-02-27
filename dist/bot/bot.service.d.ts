import { OnModuleInit } from "@nestjs/common";
import { Model } from "mongoose";
import { BotDocument } from "src/schema/bot.schema";
export declare class BotService implements OnModuleInit {
    private botModel;
    private bot;
    constructor(botModel: Model<BotDocument>);
    onModuleInit(): void;
    private handleMessages;
}
