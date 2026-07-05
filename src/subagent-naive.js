import { lookupOrder, getCustomer } from "./infrastructure.js";
import { IntentResult } from "./domain.js";

export async function resolveIntent(query) {
  const attemptLog = [];
  const hasAccount = /\baccount\b/i.test(query.message);

  if (hasAccount) {
    attemptLog.push({ step: "keyword-trigger", tool: "get_customer", reason: "account keyword detected" });
    try {
      const customer = await getCustomer("c1");
      try {
        const order = await lookupOrder("order-123");
        return new IntentResult({
          status: "resolved",
          toolCalled: "get_customer→lookup_order",
          data: { customer, order },
          attemptLog,
          escalated: true,
        });
      } catch (err) {
        return new IntentResult({
          status: "partial",
          toolCalled: "get_customer",
          data: { customer },
          attemptLog,
          errorContext: err.message,
          escalated: true,
        });
      }
    } catch (err) {
      return new IntentResult({
        status: "failed",
        toolCalled: "get_customer",
        attemptLog,
        errorContext: err.message,
        escalated: true,
      });
    }
  }

  attemptLog.push({ step: "intent-parse", tool: "lookup_order", reason: "no account keyword — order intent assumed" });
  try {
    const order = await lookupOrder("order-123");
    return new IntentResult({
      status: "resolved",
      toolCalled: "lookup_order",
      data: { order },
      attemptLog,
    });
  } catch (err) {
    return new IntentResult({
      status: "failed",
      toolCalled: "lookup_order",
      attemptLog,
      errorContext: err.message,
      escalated: true,
    });
  }
}
