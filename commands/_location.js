/*CMD
  command: /location
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

if (!params) {
  return;
}

const order = Bot.getProperty(Libs.Taxi.order.propertyName(params));

if (order && order.location) {
  Api.sendLocation(order.location);
} else {
  Bot.sendMessage("Bu so'rov topilmadi yoki yopilgan");
}
