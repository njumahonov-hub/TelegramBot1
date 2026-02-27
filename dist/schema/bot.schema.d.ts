export type BotDocument = Bot & Document;
export declare class Bot {
    chatId: number;
    firstName: string;
    username: string;
    currentTable: number;
    step: number;
    correctAnswers: number;
}
export declare const botSchema: import("mongoose").Schema<Bot, import("mongoose").Model<Bot, any, any, any, (import("mongoose").Document<unknown, any, Bot, any, import("mongoose").DefaultSchemaOptions> & Bot & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (import("mongoose").Document<unknown, any, Bot, any, import("mongoose").DefaultSchemaOptions> & Bot & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}), any, Bot>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Bot, import("mongoose").Document<unknown, {}, Bot, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Bot & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    chatId?: import("mongoose").SchemaDefinitionProperty<number, Bot, import("mongoose").Document<unknown, {}, Bot, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Bot & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    firstName?: import("mongoose").SchemaDefinitionProperty<string, Bot, import("mongoose").Document<unknown, {}, Bot, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Bot & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    username?: import("mongoose").SchemaDefinitionProperty<string, Bot, import("mongoose").Document<unknown, {}, Bot, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Bot & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    currentTable?: import("mongoose").SchemaDefinitionProperty<number, Bot, import("mongoose").Document<unknown, {}, Bot, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Bot & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    step?: import("mongoose").SchemaDefinitionProperty<number, Bot, import("mongoose").Document<unknown, {}, Bot, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Bot & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    correctAnswers?: import("mongoose").SchemaDefinitionProperty<number, Bot, import("mongoose").Document<unknown, {}, Bot, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Bot & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Bot>;
