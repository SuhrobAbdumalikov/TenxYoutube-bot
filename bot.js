import ytdl from "ytdl-core";
import { bot } from "./constants/bot.constants.js";
import { downloadVideo } from "./functions/video.function.js";
import { sendAudio } from "./functions/audio.function.js";

try {
  bot.on("message", async (msg) => {
    const chatId = msg.chat.id;
    const fullName = msg.from.first_name;

    try {
      if (msg.text === "/start") {
        await bot.sendMessage(
          chatId,
          `
Hello 👋 dear <b>${fullName}</b>, Welcome to Tenx Youtube Downloader Bot.
I can help you to download videos from youtube. 📥
Please send me a video url. Thank you! 😊
        `,
          { parse_mode: "HTML" }
        );
      } else if (ytdl.validateURL(msg.text)) {
        const wait_msg = await bot.sendMessage(
          chatId,
          "Please wait, video is downloading... ⏳"
        );

        try {
          await downloadVideo(msg, wait_msg, msg.text);
        } catch (error) {
          console.error(error);
          await bot.sendMessage(chatId, "Sorry! 😔 An error occurred. 🚫");
        }
      } else {
        bot.sendMessage(chatId, "Sorry ! 😔 This is not valid url ❌");
      }
    } catch (error) {
      await bot.sendMessage(chatId, "Sorry! 😔 failed to error ❌");
    }
  });

  bot.on("callback_query", async (data) => {
    const chatId = data.message.chat.id;
    const videoUrl = data.data.slice(1);

    try {
      const audio_wait = await bot.sendMessage(
        chatId,
        "Please wait, audio is sending... ⏳"
      );
      await sendAudio(chatId, videoUrl, audio_wait);
      await bot.answerCallbackQuery(data.id);
    } catch (error) {
      console.log(error, "error !!!");
      await bot.deleteMessage(chatId, audio_wait.message_id);
      await bot.sendMessage(
        chatId,
        "Sorry! 😔 failed to error to send the audio of the video 🚫"
      );
    }
  });
} catch (error) {
  console.log(error, "general error !!!");
}
