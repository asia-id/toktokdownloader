const TelegramBot = require("node-telegram-bot-api")
const axios = require("axios")

const token = "8792263668:AAGpJ1aTl5O6T7E1x56A9097u7aRHyNOfhY"

const bot = new TelegramBot(token,{polling:true})

console.log("Bot TikTok Downloader Aktif (1 link = 1 video)")

// ===== FUNCTION DOWNLOAD TIKTOK =====
async function getTikTok(url){
    const api = `https://tikwm.com/api/?url=${encodeURIComponent(url)}`
    const res = await axios.get(api)
    return res.data.data
}

// ===== PRIVATE CHAT =====
bot.on("message", async (msg)=>{
    if(msg.chat.type !== "private") return
    const text = msg.text
    if(!text) return

    // ignore command, hanya link
    if(text.startsWith("/")) return

    if(text.includes("tiktok.com")){
        const chatId = msg.chat.id
        try{

            // kirim pesan loading dan simpan message_id
            const loadingMsg = await bot.sendMessage(chatId,"⬇️ Mengambil video...")

            const data = await getTikTok(text)

            // kirim video
            await bot.sendVideo(chatId,data.play,{
                caption:`🎬 ${data.title}\nCreator : ${data.author.nickname}\n\nBot dibuat oleh @vixzaaFy`
            })

            // hapus pesan loading setelah video terkirim
            await bot.deleteMessage(chatId,loadingMsg.message_id)

        }catch(err){
            console.log(err)
            bot.sendMessage(chatId,"❌ Gagal download video")
        }
    }
})

// ===== START COMMAND =====
bot.onText(/\/start/, (msg)=>{
    bot.sendMessage(msg.chat.id,
`🎬 TikTok Downloader

Kirim link TikTok di chat ini untuk download video.

Bot dibuat oleh @vixzaaFy`
    )
})