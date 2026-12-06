const INVITE_URL = "https://discord.com/api/v10/invites/simping?with_counts=true&with_expiration=true";
const WIDGET_URL = "https://discord.com/api/guilds/792616375570530305/widget.json";

exports.handler = async function () {
  try {
    const [inviteRes, widgetRes] = await Promise.all([
      fetch(INVITE_URL, { headers: { "User-Agent": "SIMPING-Landing/1.0" } }),
      fetch(WIDGET_URL, { headers: { "User-Agent": "SIMPING-Landing/1.0" } })
    ]);

    if (!inviteRes.ok) throw new Error("invite failed");

    const invite = await inviteRes.json();
    let widget = null;
    if (widgetRes.ok) widget = await widgetRes.json();

    const visible = Array.isArray(widget?.members)
      ? widget.members.slice(0, 12).map((m) => ({
          username: m.username || "Member",
          status: m.status || "online",
          avatar: m.avatar_url || "",
          detail: m.game?.name ? "Playing " + m.game.name : m.channel_id ? "In voice" : "Online in SIMPING"
        }))
      : [];

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=25, stale-while-revalidate=30",
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify({
        online: invite.approximate_presence_count || 0,
        members: invite.approximate_member_count || 0,
        visible
      })
    };
  } catch (err) {
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify({
        online: 317,
        members: 8766,
        visible: [
          { username: "Spotimix", status: "ready", avatar: "", detail: "Music services ready" },
          { username: "SIMPING", status: "live", avatar: "", detail: "Join through the official invite" },
          { username: "Connection", status: "retrying", avatar: "", detail: "Live stats retrying automatically" }
        ],
        fallback: true
      })
    };
  }
};
