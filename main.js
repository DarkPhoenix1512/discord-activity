import { DiscordSDK } from "@discord/embedded-app-sdk";

const discordSdk = new DiscordSDK("1381954762358132847");

async function init() {
  await discordSdk.ready();

  const { code } = await discordSdk.commands.authorize({
    client_id: "1381954762358132847",
    scopes: ["identify", "rpc", "rpc.activities.write"],
  });

  await discordSdk.commands.authenticate({ code });

  const user = await discordSdk.commands.getCurrentUser();
  document.getElementById("status").innerText =
    `🎉 Hallo, ${user.username}#${user.discriminator}!`;
}

init();
