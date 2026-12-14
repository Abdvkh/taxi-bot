/*CMD
  command: order-posted
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (!options || !options.result || !options.bb_options) {
  return;
}

const { createFromText } = Libs.ReplyMarkupHelper.keyboardFactory;

const { orderId, ownerId } = options.bb_options;
const propertyName = Libs.Taxi.order.propertyName(orderId);
const order = Bot.getProperty(propertyName);

if (order) {
  Bot.setProperty(
    propertyName,
    { ...order, groupMessageId: options.result.message_id },
    "json"
  );
}

["whereFrom", "time", "passengersCount", "location", "contact"].forEach(
  (name) => User.deleteProp(name)
);
Api.sendMessage({
  chat_id: ownerId,
  text: "✅Qabul qilindi, javob kuting",
  reply_markup: createFromText([["🙋‍♂️Taksi kerak!"]]),
});
Libs.Stats.increment("ordersPosted");
