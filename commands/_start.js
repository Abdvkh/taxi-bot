/*CMD
  command: /start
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

const orderLink = params && params.match(/^(loc|ph)_([a-z0-9]+)$/);

if (orderLink && orderLink[1] === "loc") {
  Bot.run({ command: `/location ${orderLink[2]}` });
} else if (orderLink) {
  Bot.run({ command: `/contact ${orderLink[2]}` });
} else {
  Bot.run({ command: "ask-where-from" });
}
