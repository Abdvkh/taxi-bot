/*CMD
  command: order-failed
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (!options || !options.error || !options.bb_options) {
  return;
}

const { createFromText } = Libs.ReplyMarkupHelper.keyboardFactory;
const { orderId, ownerId } = options.bb_options;

Bot.deleteProp(Libs.Taxi.order.propertyName(orderId));
Api.sendMessage({
  chat_id: ownerId,
  text: "⛔️So'rov yuborilmadi, iltimos qayta urinib ko'ring",
  reply_markup: createFromText([["📤Jonatish", "🔙Boshqatdan"]]),
});
