const { EmbedBuilder } = require('discord.js');

const LOG_CHANNEL_ID = "1510485740851695809";
const {
  Client,
  GatewayIntentBits,
  ActivityType
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildPresences
  ]
});

const TOKEN = process.env.TOKEN;
const ROLE_ID = "1510489582435700756";
const VANITY_TEXT = ".gg/chiraqshootingrbx";

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);

  client.user.setPresence({
    activities: [
      {
        name: "Chiraq Shooting",
        type: ActivityType.Watching,
      },
    ],
    status: "online",
  });
});
});

client.on("presenceUpdate", async (oldPresence, newPresence) => {
  if (!newPresence?.member) return;

  const member = newPresence.member;
  const role = member.guild.roles.cache.get(ROLE_ID);

  if (!role) return;

  const hasStatus = newPresence.activities.some(
    activity =>
      activity.type === ActivityType.Custom &&
      activity.state &&
      activity.state.toLowerCase().includes(VANITY_TEXT.toLowerCase())
  );

  try {
    if (hasStatus && !member.roles.cache.has(ROLE_ID)) {
      await member.roles.add(role);

const logChannel = member.guild.channels.cache.get(LOG_CHANNEL_ID);

const embed = new EmbedBuilder()
  .setTitle("Vanity Role Added")
  .setDescription(
    `${member} has added the vanity (.gg/chiraqshootingRBX) to their status, their role has been added.\n\n**Chiraq Shooting • discord.gg/chiraqshootingRBX**`
  );

if (logChannel) await logChannel.send({ embeds: [embed] });
    }

    if (!hasStatus && member.roles.cache.has(ROLE_ID)) {
     await member.roles.remove(role);

const logChannel = member.guild.channels.cache.get(LOG_CHANNEL_ID);

const embed = new EmbedBuilder()
  .setTitle("Vanity Role Removed")
  .setDescription(
    `${member} has removed the vanity (.gg/chiraqshootingRBX) from their status, their role has been removed.\n\n**Chiraq Shooting • discord.gg/chiraqshootingRBX**`
  );

if (logChannel) await logChannel.send({ embeds: [embed] });
    }
  } catch (err) {
    console.error(err);
  }
});

client.login(TOKEN);