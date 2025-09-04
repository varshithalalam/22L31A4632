// src/logger.js

export async function Log(level, message, token) {
  try {
    const res = await fetch("/evaluation-service/logs", {  // relative path works with proxy
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        stack: "frontend",
        level: level,
        package: "api",
        message: message
      })
    });

    if (!res.ok) {
      console.error(`❌ Log failed [${res.status}]`);
      return null;
    }

    const data = await res.json();
    console.log("✅ Log stored:", data);
    return data;
  } catch (err) {
    console.error("❌ Logging error:", err.message);
    return null;
  }
}
