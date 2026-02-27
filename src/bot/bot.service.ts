import { Injectable, OnModuleInit } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Bot, BotDocument } from "src/schema/bot.schema";
import  TelegramBot from "node-telegram-bot-api";

@Injectable()
export class BotService implements OnModuleInit {
    private bot: TelegramBot;

    constructor(@InjectModel(Bot.name) private botModel: Model<BotDocument>) {
        this.bot = new TelegramBot(process.env.BOT_TOKEN as string, { polling: true });
    }

    onModuleInit() {
        this.handleMessages();
    }

  
    private handleMessages() {
        this.bot.on("message", async (msg: TelegramBot.Message) => {
            const chatId = msg.chat.id;
            const text = msg.text;
            let user = await this.botModel.findOne({ chatId: chatId});

            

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
                await this.botModel.findOneAndUpdate(
                    { chatId: chatId },
                    { step: 0, correctAnswers: 0, currentTable: 2, name: msg.from?.first_name || 'User' },
                    { upsert: true, new: true }
                );
                return this.bot.sendMessage(chatId, "Xush kelibsiz! Ko'paytirish jadvalini o'rganamiz. \nBoshlash uchun /question ni bosing.", keyboard);
            }

            if (text === '/question') {
                if (!user) return this.bot.sendMessage(chatId, "Avval /start ni bosing.", keyboard);
                
                if (user.currentTable > 9) {
                    return this.bot.sendMessage(chatId, "Siz barcha jadvallarni tugatdingiz! Qayta boshlash uchun /start ni bosing.", keyboard);
                }

                await this.botModel.updateOne(
                    { chatId: chatId }, 
                    { step: 1, correctAnswers: 0 }
                );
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
                    await this.botModel.updateOne(
                        { chatId: chatId }, 
                        { step: nextStep, correctAnswers: totalCorrect }
                    );
                    await this.bot.sendMessage(chatId, `${nextStep}-savol: ${currentTable} * ${nextStep} = ?`);
                } else {
                
                    const nextTable = currentTable + 1;
                    const wrongAnswers = 9 - totalCorrect;
                    let resultMsg = `*${currentTable}-lik jadval tugadi!* \n✅ To'g'ri: ${totalCorrect} \n❌ Xato: ${wrongAnswers}`;

                    if (nextTable <= 9) {
                        resultMsg += `\n\nKeyingi bosqich: ${nextTable}-lik jadval. \nDavom etish uchun yana /question ni bosing.`;
                        await this.botModel.updateOne(
                            { chatId: chatId }, 
                            { step: 0, currentTable: nextTable, correctAnswers: 0 }
                        );
                    } else {
                        resultMsg += "\n\n🏆 Tabriklaymiz! Siz 2 dan 9 gacha bo'lgan barcha ko'paytirish jadvallarini muvaffaqiyatli tugatdingiz!, qaytadan boshalsh uchun /start ni bosing";
                        await this.botModel.updateOne(
                            { chatId: chatId}, 
                            { step: 0, currentTable: 2, correctAnswers: 0 } 
                        );
                    }
                    
                    await this.bot.sendMessage(chatId, resultMsg, { parse_mode: 'Markdown' });
                }
            }
        });
    }

}