const ICON = "https://cdn.discordapp.com/icons/792616375570530305/a_d4650e2fe842a1628053eae38ed80b25.webp?size=256&animated=true";

exports.handler = async function () {
  try {
    const res = await fetch(ICON, { headers: { "User-Agent": "SIMPING-Landing/1.0" } });
    if (!res.ok) throw new Error("icon failed");
    const buf = Buffer.from(await res.arrayBuffer());
    return {
      statusCode: 200,
      headers: {
        "Content-Type": res.headers.get("content-type") || "image/webp",
        "Cache-Control": "public, max-age=86400"
      },
      body: buf.toString("base64"),
      isBase64Encoded: true
    };
  } catch (e) {
    return { statusCode: 404, body: "" };
  }
};
