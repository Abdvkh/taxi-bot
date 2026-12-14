/*CMD
  command: delete-order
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

const pressedInGroup = String(request.message.chat.id) === String(GROUP_ID);
const groupMessageId = pressedInGroup
  ? request.message.message_id
  : order.groupMessageId;

Bot.deleteProp(propertyName);
Api.answerCallbackQuery({ callback_query_id: request.id });
if (groupMessageId) {
  Api.deleteMessage({ chat_id: GROUP_ID, message_id: groupMessageId });
}
if (!pressedInGroup) {
  Api.deleteMessage({
    chat_id: request.message.chat.id,
    message_id: request.message.message_id,
  });
}
Api.sendMessage({
  chat_id: GROUP_ID,
  text: `✅${Libs.commonLib.getLinkFor(
    order.owner
  )} -ning so'rovi yopildi, rahmat!`,
  parse_mode: "markdown",
});
Libs.Stats.increment("ordersClosed");

function showAlert(text) {
  Api.answerCallbackQuery({
    callback_query_id: request.id,
    text,
    show_alert: true,
  });
}
