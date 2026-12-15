/*CMD
  command: /webapp
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

const ADMIN_ID = 469750202;
const GROUP_ID = -1001861709110;

if (!user || String(user.telegramid) !== String(ADMIN_ID)) {
  return;
}

const { create: createInlineKeyboard, Button } =
  Libs.ReplyMarkupHelper.inlineKeyboardFactory;

Api.sendMessage({
  chat_id: GROUP_ID,
  text: "🚀Yangilik! Endi taksini ilovamiz orqali ham buyurtma qilishingiz mumkin.\n\nPastdagi tugmani bosing👇",
  reply_markup: createInlineKeyboard([
    // NOTE: Telegram rejects web_app buttons in groups, so this must stay a t.me link
    [Button("🚕Ilovani ochish", { url: "https://t.me/angrentaxibot?startapp" })],
  ]),
});
