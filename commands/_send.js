/*CMD
  command: /send
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 📤jonatish
  group: 
CMD*/

const { create: createOrder, createId, propertyName } = Libs.Taxi.order;
const { create: createInlineKeyboard, Button } =
  Libs.ReplyMarkupHelper.inlineKeyboardFactory;

const ADMIN_ID = 469750202;
const GROUP_ID = -1001861709110;
const MAP_ZOOM = 15;

const whereFrom = User.getProperty("whereFrom");
const time = User.getProperty("time");
const passengersCount = User.getProperty("passengersCount");
const savedLocation = User.getProperty("location");
const { first_name, phone_number } = User.getProperty("contact") || {};
const phoneMatch = String(phone_number).match(/998[0-9]{9}/);

if (!whereFrom || !time || !passengersCount || !phoneMatch) {
  Bot.sendKeyboard(
    "🔙Boshqatdan",
    "⛔️Malumotlar to'liq emas, iltimos boshqatdan to'ldiring"
  );
  return;
}

const phoneNumber = phoneMatch[0];
const location =
  savedLocation && savedLocation.longitude && savedLocation.latitude
    ? {
        longitude: savedLocation.longitude,
        latitude: savedLocation.latitude,
      }
    : null;
const orderId = createId();
const order = createOrder({
  fromUser: user,
  whereFrom,
  time,
  passengersCount,
  phoneNumber,
});
const orderButtons = [
  [
    Button("Topildi (so'rovni o'chirish)", {
      callback_data: `delete-order ${orderId}`,
    }),
  ],
  ...(location ? [[Button("Joyni olish", { url: getOrderLink("loc") })]] : []),
  [Button("Raqamni olish", { url: getOrderLink("ph") })],
];
const mapButtons = location ? [getMapButtons(location)] : [];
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
    location,
    contact: { first_name, phone_number: phoneNumber },
  },
  "json"
);

Api.sendMessage({ ...body });
Api.sendMessage({
  ...body,
  chat_id: ADMIN_ID,
  reply_markup: createInlineKeyboard([...orderButtons, ...mapButtons]),
});
Api.sendMessage({
  ...body,
  chat_id: GROUP_ID,
  reply_markup: createInlineKeyboard(orderButtons),
  on_result: "order-posted",
  on_error: "order-failed",
  bb_options: { orderId, ownerId: user.telegramid },
});

function getOrderLink(type) {
  return `https://t.me/angrentaxibot?start=${type}_${orderId}`;
}

function getMapButtons({ longitude, latitude }) {
  const yandexPoint = `${longitude},${latitude}`;

  return [
    Button("Google Map", {
      web_app: {
        url: `https://maps.google.com/maps?q=${latitude},${longitude}&z=${MAP_ZOOM}&output=embed`,
      },
    }),
    Button("Yandex Map", {
      web_app: {
        url: `https://yandex.com/maps/?ll=${yandexPoint}&mode=whatshere&whatshere[point]=${yandexPoint}&whatshere[zoom]=${MAP_ZOOM}&z=${MAP_ZOOM}`,
      },
    }),
  ];
}
