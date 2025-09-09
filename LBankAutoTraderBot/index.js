const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');
require('dotenv').config();

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "🤖 ربات تریدر LBank به خدمت شماست!");
});

bot.onText(/\/trade/, async (msg) => {
  const chatId = msg.chat.id;
  try {
    // Sample: Fetch market price from LBank
    const response = await axios.get('https://api.lbank.info/v2/ticker.do?symbol=pepe_usdt');
    const price = response.data.ticker.latest;
    bot.sendMessage(chatId, `💰 قیمت فعلی PEPE/USDT: ${price}`);
  } catch (err) {
    bot.sendMessage(chatId, "❌ خطا در دریافت داده‌ها.");
  }
});