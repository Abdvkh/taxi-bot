class Order {
  constructor({ fromUser, whereFrom, passengersCount, time, phoneNumber }) {
    this.fromUser = fromUser;
    this.whereFrom = whereFrom;
    this.passengersCount = passengersCount;
    this.time = time;
    this.phoneNumber = phoneNumber;
  }

  toString() {
    const userLink = Libs.commonLib.getLinkFor(this.fromUser);
    const contact = `+${this.phoneNumber.replace("+", "").slice(0, 8)}xxxx`;

    return `*Kimdan:* ${userLink}\n\n📍*Qayerdan:* ${this.whereFrom}\n👥*Odam soni:* ${this.passengersCount} kishi\n🕰*Vaqti:* ${this.time}\n\n📞*Raqam:* ${contact}`;
  }
}

function createOrder(options) {
  return new Order(options);
}

function createOrderId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
}

function getOrderPropertyName(orderId) {
  return `order:${orderId}`;
}

publish({
  order: {
    create: createOrder,
    createId: createOrderId,
    propertyName: getOrderPropertyName,
  },
});
