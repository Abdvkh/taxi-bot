/*CMD
  command: onGitPush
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

const REPOSITORY = "Abdvkh/taxi-bot";
const BRANCH = "master";

if (!options || options.method !== "POST" || typeof content !== "string") {
  return;
}

const headers = options.headers || {};
const secret = Bot.getProperty("githubWebhookSecret");

if (headers["X-Github-Event"] !== "push") {
  return;
}
if (!secret || !hasValidSignature(headers["X-Hub-Signature-256"])) {
  return;
}
if (!isExpectedPush()) {
  return;
}

Bot.importGit({
  branch: BRANCH,
  success: "onGitImportCompleted",
});
WebApp.render({ content: { accepted: true }, mime_type: "application/json" });

function hasValidSignature(received) {
  const expected =
    "sha256=" +
    CryptoJS.HmacSHA256(content, secret).toString(CryptoJS.enc.Hex);

  if (typeof received !== "string" || received.length !== expected.length) {
    return false;
  }

  let difference = 0;
  for (let i = 0; i < expected.length; i++) {
    difference |= expected.charCodeAt(i) ^ received.charCodeAt(i);
  }
  return difference === 0;
}

function isExpectedPush() {
  try {
    const event = JSON.parse(content);
    return (
      event.ref === `refs/heads/${BRANCH}` &&
      event.repository.full_name === REPOSITORY
    );
  } catch (error) {
    return false;
  }
}
