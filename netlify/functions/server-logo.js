exports.handler = async function () {
  return {
    statusCode: 302,
    headers: {
      Location: "https://cdn.discordapp.com/icons/792616375570530305/a_d4650e2fe842a1628053eae38ed80b25.webp?size=256&animated=true",
      "Cache-Control": "public, max-age=86400"
    },
    body: ""
  };
};
