import ytdl from "ytdl-core";
import { bot } from "../constants/bot.constants.js";

export async function downloadVideo(msg, wait_msg, videoUrl) {
  const info = await ytdl.getInfo(videoUrl);
  const video_title = info.videoDetails.title;

  const FullData = info.formats.filter(
    (video) => video.hasVideo === true && video.hasAudio === true
  );

  const chunks = [];
  const readable = ytdl(msg.text, {
    format: FullData[0],
    quality: "highestvideo",
  });

  readable.on("data", (chunk) => {
    chunks.push(Buffer.from(chunk));
  });

  readable.on("end", async () => {
    const videoBuffer = Buffer.concat(chunks);
    await bot.sendVideo(
      msg.chat.id,
      videoBuffer,
      {
        caption: `
- <b>${video_title}</b>
- <a href="${msg.text}">Youtube Link</a> 
- Downloaded by - <a href="https://t.me/TenxYoutubeBot">@TenxYoutubeBot</a> 
- Made by - <a href="https://tenx.uz">tenx.uz</a> 
          `,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: "📍 Tenx Group (channel)",
                url: "https://t.me/tenx_group",
              },
            ],
            [
              {
                text: "🔊 Download Audio (mp3)",
                callback_data: `a${msg.text}`,
              },
            ],
          ],
        },
      },
      { contentType: "video/mp4", filename: `${video_title}.mp4 🎞` }
    );
    await bot.deleteMessage(msg.chat.id, msg.message_id);
    await bot.deleteMessage(msg.chat.id, wait_msg.message_id);
  });
}
