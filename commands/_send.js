/*CMD
  command: /send
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 📤jonatish
CMD*/

const { create: createOrder, createId, propertyName } = Libs.Taxi.order;
const { create: createInlineKeyboard, Button } =
  Libs.ReplyMarkupHelper.inlineKeyboardFactory;

const ADMIN_ID = 469750202;
const GROUP_ID = -1001861709110;

const whereFrom = User.getProperty("whereFrom");
const time = User.getProperty("time");
const passengersCount = User.getProperty("passengersCount");
const { longitude, latitude } = User.getProperty("location") || {};
const { first_name, phone_number } = User.getProperty("contact") || {};
const phoneMatch = String(phone_number).match(/998[0-9]{9}/);

if (
  !whereFrom ||
  !time ||
  !passengersCount ||
  !longitude ||
  !latitude ||
  !phoneMatch
) {
  Bot.sendKeyboard(
    "🔙Boshqatdan",
    "⛔️Malumotlar to'liq emas, iltimos boshqatdan to'ldiring"
  );
  return;
}

const phoneNumber = phoneMatch[0];
const orderId = createId();
const order = createOrder({
  fromUser: user,
  whereFrom,
  time,
  passengersCount,
  phoneNumber,
});
const body = {
  text: order.toString(),
  parse_mode: "markdown",
};

Bot.setProperty(
  propertyName(orderId),
  {
    owner: {
      telegramid: user.telegramid,
      username: user.username,
      first_name: user.first_name,
      last_name: user.last_name,
    },
    location: { longitude, latitude },
    contact: { first_name, phone_number: phoneNumber },
  },
  "json"
);

Api.sendMessage({ ...body });
Api.sendMessage({ chat_id: ADMIN_ID, ...body });
Api.sendMessage({
  ...body,
  chat_id: GROUP_ID,
  reply_markup: createInlineKeyboard([
    [
      Button("Topildi (so'rovni o'chirish)", {
        callback_data: `delete-order ${orderId}`,
      }),
    ],
    [Button("Joyni olish", { url: getOrderLink("loc") })],
    [Button("Raqamni olish", { url: getOrderLink("ph") })],
  ]),
  on_result: "order-posted",
  on_error: "order-failed",
  bb_options: { orderId, ownerId: user.telegramid },
});

function getOrderLink(type) {
  return `https://t.me/angrentaxibot?start=${type}_${orderId}`;
}
