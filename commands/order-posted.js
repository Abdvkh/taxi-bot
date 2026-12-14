/*CMD
  command: order-posted
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
CMD*/

if (!options || !options.result || !options.bb_options) {
  return;
}

const { createFromText } = Libs.ReplyMarkupHelper.keyboardFactory;

["whereFrom", "time", "passengersCount", "location", "contact"].forEach(
  (name) => User.deleteProp(name)
);
Api.sendMessage({
  chat_id: options.bb_options.ownerId,
  text: "✅Qabul qilindi, javob kuting",
  reply_markup: createFromText([["🙋‍♂️Taksi kerak!"]]),
});
