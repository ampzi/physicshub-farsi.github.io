// app/(core)/utils/sendFeedback.ts
export const sendFeedbackToDiscord = async (
  rating: number,
  comment: string,
  path: string
) => {
  const WEBHOOK_URL =
    process.env.NEXT_PUBLIC_DISCORD_WEBHOOK_URL_FEEDBACK || "";

  // No webhook configured: skip sending quietly so the console stays clean
  // and the visitor still gets the thank-you state.
  if (!WEBHOOK_URL) {
    return true;
  }

  const message = {
    embeds: [
      {
        title: "🌟 New User Feedback",
        color: rating >= 4 ? 0x00ff00 : rating <= 2 ? 0xff0000 : 0xffff00,
        fields: [
          { name: "Rating", value: "⭐".repeat(rating), inline: true },
          { name: "Page", value: path, inline: true },
          {
            name: "Device",
            value:
              navigator.userAgent.split(") ")[0].split(" (")[1] || "Unknown",
            inline: true,
          },
          {
            name: "Comment",
            value: `\`\`\`${comment || "No comment provided"}\`\`\``,
          },
        ],
        timestamp: new Date().toISOString(),
      },
    ],
  };

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message),
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    return true;
  } catch (error) {
    console.error("Error sending feedback:", error);
    return false;
  }
};
