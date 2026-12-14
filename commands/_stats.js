/*CMD
  command: /stats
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

if (!user || String(user.telegramid) !== String(ADMIN_ID)) {
  return;
}

const rows = [
  ["👥Yangi foydalanuvchilar", "users"],
  ["🔗Ochilgan havolalar", "linkOpens"],
  ["🚕Yuborilgan so'rovlar", "ordersPosted"],
  ["✅Yopilgan so'rovlar", "ordersClosed"],
].map(([label, metric]) => {
  const { today, total } = Libs.Stats.get(metric);
  return `${label}: ${today} / ${total}`;
});

Api.sendMessage({
  chat_id: ADMIN_ID,
  text: ["📊Statistika (bugun / jami)", "", ...rows].join("\n"),
});
