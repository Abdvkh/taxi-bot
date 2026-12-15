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
  text: [
    "🚀Yangilik! Endi taksini ilovamiz orqali ham buyurtma qilishingiz mumkin.",
    "Avvalgidek bot orqali ham buyurtma bersa bo'ladi: @angrentaxibot ga shaxsiy chatda /start yuboring yoki «🙋‍♂️Taksi kerak!» tugmasini bosing.",
    "Pastdagi tugmalardan birini tanlang👇",
  ].join("\n\n"),
  reply_markup: createInlineKeyboard([
    // NOTE: Telegram rejects web_app, location and contact buttons in groups, so these must stay t.me links
    [Button("🚕Ilovani ochish", { url: "https://t.me/angrentaxibot?startapp" })],
    [
      Button("🙋‍♂️Taksi kerak!", {
        url: "https://t.me/angrentaxibot?start=order",
      }),
    ],
  ]),
});
