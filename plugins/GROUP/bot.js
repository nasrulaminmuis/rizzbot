async function handle(sock, m, messenger) {
  return await messenger.reply(`Helo ada yang bisa di bantu ?`);
}

export default {
  name: "Bot Greeting",
  Description: "Berinteraksi dengan sistem bot.",
  Commands: ["halo bot", "bot"],
  handle,
};
