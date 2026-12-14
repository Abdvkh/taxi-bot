/*CMD
  command: /send
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: ✅Qabul qilindi, javob kuting
  keyboard: 🙋‍♂️Taksi kerak!
  aliases: 📤jonatish
  group: 
CMD*/

const { create: createOrder } = Libs.Taxi.order;
const { create: createInlineKeyboard, Button } =
  Libs.ReplyMarkupHelper.inlineKeyboardFactory;

const { longitude, latitude } = User.getProperty("location") || {longitude: "", latitude: ""};
const { first_name, phone_number } = User.getProperty("contact");

const admin = 469750202;
const group = -1001861709110;
const mapZoomRate = 15;
const googleMapsButton = Button('Google Map', { web_app: { url: `https://maps.google.com/maps?q=${latitude},${longitude}&z=${mapZoomRate}&output=embded` } });;
const yandexMapsButton = Button('Yandex Map', { web_app: { url: `https://yandex.com/maps/?ll=${latitude},${longitude}&mode=whatshere&whatshere[point]=${latitude},${longitude}&whatshere[zoom]=${mapZoomRate}&z=${mapZoomRate}` } });

const order = createOrder({
  fromUser: user,
  whereFrom: User.getProperty("whereFrom"),
  time: User.getProperty("time"),
  passengersCount: User.getProperty("passengersCount"),
  phoneNumber: phone_number,
});
const keyboard = [
  [
    Button("Topildi (so'rovni o'chirish)", {
      url: getTaxiConfirmationLink(user.telegramid),
    }),
  ],
  [Button("Joyni olish", { url: getLocationLink(longitude, latitude) })],
  [
    Button("Raqamni olish", {
      url: getPhoneNumberLink(first_name, phone_number),
    }),
  ],
];
const body = {
  text: order.toString(),
  parse_mode: "markdown",
};

Api.sendMessage({ ...body });
Api.sendMessage({ chat_id: admin, ...body, reply_markup: createInlineKeyboard([...keyboard, [ googleMapsButton, yandexMapsButton ] ]) });
Api.sendMessage({
  ...body,
  chat_id: group,
  reply_markup: createInlineKeyboard(keyboard),
});

function getTaxiConfirmationLink(requestOwnerID) {
  return `https://t.me/angrentaxibot?start=close${requestOwnerID}`;
}

function getLocationLink(longitude, latitude) {
  const parsedLongitude = longitude.toString().replace(".", "_");
  const parsedLatitude = latitude.toString().replace(".", "_");

  return `https://t.me/angrentaxibot?start=l${parsedLongitude}-${parsedLatitude}`;
}

function getPhoneNumberLink(first_name, phone_number) {
  const parsedFirstName = first_name.replace(" ", "");

  return `https://t.me/angrentaxibot?start=ph${parsedFirstName}-${phone_number}`;
}
