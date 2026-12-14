/*CMD
  command: wait-location
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

User.setProperty("location", request.location, "json");
Bot.sendMessage("✅Joyingiz saqlandi");
Bot.run({ command: "ask-passengers-count" });
