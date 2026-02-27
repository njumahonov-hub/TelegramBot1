"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BotService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const bot_schema_1 = require("../schema/bot.schema");
const node_telegram_bot_api_1 = __importDefault(require("node-telegram-bot-api"));
let BotService = class BotService {
    botModel;
    bot;
    constructor(botModel) {
        this.botModel = botModel;
        this.bot = new node_telegram_bot_api_1.default(process.env.BOT_TOKEN, { polling: true });
    }
    onModuleInit() {
        this.handleMessages();
    }
    handleMessages() {
        this.bot.on("message", async (msg) => {
            const chatId = msg.chat.id;
            const text = msg.text;
            let user = await this.botModel.findOne({ chatId: chatId });
            const keyboard = {
                reply_markup: {
                    keyboard: [
                        [{ text: '/start' }, { text: '/question' }]
                    ],
                    resize_keyboard: true,
                    one_time_keyboard: true
                }
            };
            if (text === '/start') {
                await this.botModel.findOneAndUpdate({ chatId: chatId }, { step: 0, correctAnswers: 0, currentTable: 2, name: msg.from?.first_name || 'User' }, { upsert: true, new: true });
                return this.bot.sendMessage(chatId, "Xush kelibsiz! Ko'paytirish jadvalini o'rganamiz. \nBoshlash uchun /question ni bosing.", keyboard);
            }
            if (text === '/question') {
                if (!user)
                    return this.bot.sendMessage(chatId, "Avval /start ni bosing.", keyboard);
                if (user.currentTable > 9) {
                    return this.bot.sendMessage(chatId, "Siz barcha jadvallarni tugatdingiz! Qayta boshlash uchun /start ni bosing.", keyboard);
                }
                await this.botModel.updateOne({ chatId: chatId }, { step: 1, correctAnswers: 0 });
                return this.bot.sendMessage(chatId, `Tayyor bo'ling! \n${user.currentTable}-lik ko'paytirish jadvali.\n1-savol: ${user.currentTable} * 1 = ?`);
            }
            if (user && user.step > 0 && user.step <= 9) {
                const currentTable = user.currentTable;
                const currentStep = user.step;
                const correctAnswer = currentTable * currentStep;
                const userAnswer = parseInt(text || "");
                let totalCorrect = user.correctAnswers;
                if (userAnswer === correctAnswer) {
                    totalCorrect++;
                }
                if (currentStep < 9) {
                    const nextStep = currentStep + 1;
                    await this.botModel.updateOne({ chatId: chatId }, { step: nextStep, correctAnswers: totalCorrect });
                    await this.bot.sendMessage(chatId, `${nextStep}-savol: ${currentTable} * ${nextStep} = ?`);
                }
                else {
                    const nextTable = currentTable + 1;
                    const wrongAnswers = 9 - totalCorrect;
                    let resultMsg = `*${currentTable}-lik jadval tugadi!* \n✅ To'g'ri: ${totalCorrect} \n❌ Xato: ${wrongAnswers}`;
                    if (nextTable <= 9) {
                        resultMsg += `\n\nKeyingi bosqich: ${nextTable}-lik jadval. \nDavom etish uchun yana /question ni bosing.`;
                        await this.botModel.updateOne({ chatId: chatId }, { step: 0, currentTable: nextTable, correctAnswers: 0 });
                    }
                    else {
                        resultMsg += "\n\n🏆 Tabriklaymiz! Siz 2 dan 9 gacha bo'lgan barcha ko'paytirish jadvallarini muvaffaqiyatli tugatdingiz!, qaytadan boshalsh uchun /start ni bosing";
                        await this.botModel.updateOne({ chatId: chatId }, { step: 0, currentTable: 2, correctAnswers: 0 });
                    }
                    await this.bot.sendMessage(chatId, resultMsg, { parse_mode: 'Markdown' });
                }
            }
        });
    }
};
exports.BotService = BotService;
exports.BotService = BotService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(bot_schema_1.Bot.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], BotService);
//# sourceMappingURL=bot.service.js.map