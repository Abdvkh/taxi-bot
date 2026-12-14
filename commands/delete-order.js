/*CMD
  command: delete-order
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
CMD*/

const ADMIN_ID = 469750202;

if (!params || !request || !request.data || !request.message) {
  return;
}

const propertyName = Libs.Taxi.order.propertyName(params);
const order = Bot.getProperty(propertyName);

if (!order) {
  showAlert("Bu so'rov topilmadi yoki yopilgan");
  return;
}

const permittedList = [order.owner.telegramid, ADMIN_ID].map(String);

if (!permittedList.includes(String(request.from.id))) {
  showAlert(
    "Siz sorovni yopishga haqdor emassiz, yolovchi yoki admindan sorang"
  );
  return;
}

const chatId = request.message.chat.id;

Bot.deleteProp(propertyName);
Api.answerCallbackQuery({ callback_query_id: request.id });
Api.deleteMessage({
  chat_id: chatId,
  message_id: request.message.message_id,
});
Api.sendMessage({
  chat_id: chatId,
  text: `✅${Libs.commonLib.getLinkFor(
    order.owner
  )} -ning so'rovi yopildi, rahmat!`,
  parse_mode: "markdown",
});

function showAlert(text) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text,
    show_alert: true,
  });
}
