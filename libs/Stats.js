const TASHKENT_OFFSET_MS = 5 * 60 * 60 * 1000;

function getPropertyNames(metric) {
  const today = new Date(Date.now() + TASHKENT_OFFSET_MS)
    .toISOString()
    .slice(0, 10);

  return {
    total: `stats:${metric}:total`,
    today: `stats:${metric}:${today}`,
  };
}

function increment(metric) {
  const { total, today } = getPropertyNames(metric);

  [total, today].forEach((name) =>
    Bot.setProperty(name, Bot.getProperty(name, 0) + 1, "integer")
  );
}

function get(metric) {
  const { total, today } = getPropertyNames(metric);

  return {
    total: Bot.getProperty(total, 0),
    today: Bot.getProperty(today, 0),
  };
}

publish({ increment, get });
