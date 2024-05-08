import TelegramBot from "node-telegram-bot-api";
import { TOKEN } from "./token.constants.js";

export const bot = new TelegramBot(TOKEN, { polling: true });
