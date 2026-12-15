/*CMD
  command: *
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (!tgUpdate || !tgUpdate.message || !chat || chat.chat_type !== "private") {
  return;
}

const { createFromText } = Libs.ReplyMarkupHelper.keyboardFactory;

Api.sendMessage({
  text: "Taksi kerak bo'lsa, pastdagi tugmani bosing👇",
  reply_markup: createFromText([["🙋‍♂️Taksi kerak!"]]),
});
