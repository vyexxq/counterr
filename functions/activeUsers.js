import fetch from "node-fetch";

export async function handler(event, context) {
  const UPSTASH_URL = "https://gusc1-native-cattle-30153.upstash.io";
  const UPSTASH_TOKEN = "AXXJASQgNzBjOGJlNWQtZDBhZC00YzRjLTgyNTYtZTU0MTJjYmIzZDNmNjY4NzYwMzNiNzg4NDU5M2IzZDhhOTY2ODllMmMwYjE=";

  const visitorId = event.queryStringParameters.id;

  // Add visitor with TTL of 15 seconds
  await fetch(`${UPSTASH_URL}/SETEX/${visitorId}/15/1`, {
    method: "POST",
    headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` }
  });

  // Get all active users
  const res = await fetch(`${UPSTASH_URL}/KEYS/*`, {
    headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` }
  });
  const users = await res.json();

  return {
    statusCode: 200,
    body: JSON.stringify({ activeUsers: users.length })
  };
}
