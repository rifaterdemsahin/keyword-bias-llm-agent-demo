export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function formatDuration(ms) {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export function countKeyword(message, keyword) {
  const regex = new RegExp(keyword, "gi");
  const matches = message.match(regex);
  return matches ? matches.length : 0;
}

export function extractOrderId(message) {
  const match = message.match(/#?\d{4,6}/);
  if (match) return `order-${match[0].replace("#", "").slice(-3)}`;
  const commonMatch = message.match(/order[- ]?(\d{3,6})/i);
  if (commonMatch) return `order-${commonMatch[1]}`;
  return null;
}

export function computeMetrics(results) {
  const total = results.length;
  const correct = results.filter(r => r.naiveCorrect !== undefined ? r.naiveCorrect : r.correct).length;
  const escalated = results.filter(r => r.escalated).length;
  const successRate = total > 0 ? ((correct / total) * 100).toFixed(1) : "0.0";
  const escalationRate = total > 0 ? ((escalated / total) * 100).toFixed(1) : "0.0";
  return { total, correct, escalated, successRate, escalationRate };
}

export function padRight(str, len) {
  return str.length >= len ? str : str + " ".repeat(len - str.length);
}

export function padLeft(str, len) {
  return str.length >= len ? str : " ".repeat(len - str.length) + str;
}
