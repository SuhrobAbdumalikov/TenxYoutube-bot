import ytdl from "ytdl-core";
import { bot } from "../constants/bot.constants.js";

export async function sendAudio(chatId, videoUrl, audio_wait) {
  const info = await ytdl.getInfo(videoUrl);
  const video_title = info.videoDetails.title;
  const audioReadable = ytdl(videoUrl, {
    filter: "audioonly",
    quality: "highestaudio",
  });
  const chunks = [];

  audioReadable.on("data", (chunk) => {
    chunks.push(Buffer.from(chunk));
  });

  audioReadable.on("end", async () => {
    await bot.sendAudio(
      chatId,
      Buffer.concat(chunks),
      {
        caption: `
  - Downloaded by - <a href="https://t.me/TenxYoutubeBot">@TenxYoutubeBot</a>
        `,
        parse_mode: "HTML",
      },
      { contentType: "audio/mp3", filename: `${video_title}.mp3` }
    );
    await bot.deleteMessage(chatId, audio_wait.message_id);
  });
}
