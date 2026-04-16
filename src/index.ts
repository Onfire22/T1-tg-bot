import "dotenv/config";
import { Bot, InlineKeyboard, Keyboard } from "grammy";
import { URLS } from "./constants.js";

const main = async () => {
  if (!process.env.TG_API_KEY) {
    throw new Error(
      "Api ключ не найден, необходимо добавить ключ в .env -> TG_API_KEY",
    );
  }

  const bot = new Bot(process.env.TG_API_KEY);

  bot.on("message:document", async (ctx) => {
    await ctx.reply("Отправка файлов не поддерживается");
  });

  await bot.api.setMyCommands([
    {
      command: "start",
      description: "Запустить бота",
    },
    {
      command: "geolocation",
      description: "Моя локация",
    },
  ]);

  bot.command("start", async (ctx) => {
    const keyboard = new InlineKeyboard()
      .webApp("ХМАО", URLS.hmao)
      .webApp("Ставрополь", URLS.stavr)
      .webApp("Облако", URLS.cloud);

    await ctx.reply("Выберите город:", { reply_markup: keyboard });
  });

  bot.command("geolocation", async (ctx) => {
    const keyboard = new Keyboard()
      .requestLocation("Поделиться моим местополежением")
      .resized();

    await ctx.reply("Нажми кнопку чтобы поделиться геолокацией:", {
      reply_markup: keyboard,
    });
  });

  bot.on("message:location", async (ctx) => {
    const { latitude, longitude } = ctx.message.location;

    await ctx.reply(`Ваша локация: ${latitude}, ${longitude}`, {
      reply_markup: { remove_keyboard: true },
    });
  });

  bot.catch((e) => console.log(e.error));
  await bot.start();
};

main();
