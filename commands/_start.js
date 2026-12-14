/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// TODO: remove the old link formats once no group posts use them
const oldLocation = params && params.match(/^l(\d+(?:_\d+)?)-(\d+(?:_\d+)?)$/);
const oldContact = params && params.match(/^ph(.*)-(\d+)$/);
const orderLink = params && params.match(/^(loc|ph)_([a-z0-9]+)$/);

if (orderLink && orderLink[1] === "loc") {
  Bot.run({ command: `/location ${orderLink[2]}` });
} else if (orderLink) {
  Bot.run({ command: `/contact ${orderLink[2]}` });
} else if (oldLocation) {
  Api.sendLocation({
    longitude: oldLocation[1].replace("_", "."),
    latitude: oldLocation[2].replace("_", "."),
  });
} else if (oldContact) {
  Api.sendContact({
    first_name: oldContact[1],
    phone_number: oldContact[2],
  });
} else if (params && /^close\d+$/.test(params)) {
  Bot.sendMessage("Bu eski so'rov, uni yopish uchun adminga murojaat qiling");
} else {
  Bot.run({ command: "ask-where-from" });
}

if (orderLink || oldLocation || oldContact) {
  Libs.Stats.increment("linkOpens");
}
if (!User.getProperty("countedInStats")) {
  User.setProperty("countedInStats", true, "boolean");
  Libs.Stats.increment("users");
}
