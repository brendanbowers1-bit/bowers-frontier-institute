export function liveFeedUnavailableReason(baseUrl = "/", env = {}) {
  if (baseUrl && baseUrl !== "/") {
    return "Live credit-collar feed is unavailable on static subpath deployments.";
  }
  const enabled = String(env.VITE_LIVE_CREDIT_FEED ?? "").toLowerCase() === "true";
  if (!enabled) {
    return "Live credit-collar feed is opt-in and disabled on this static research snapshot.";
  }
  return null;
}
