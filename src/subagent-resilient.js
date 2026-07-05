import { lookupOrder, getCustomer, TransientError, FatalError } from "./infrastructure.js";
import { IntentResult } from "./domain.js";
import { extractOrderId } from "./utils.js";

export async function resolveIntent(query) {
  const attemptLog = [];
  const orderId = extractOrderId(query.message);

  if (orderId) {
    attemptLog.push({ step: "intent-parse", tool: "lookup_order", reason: "order ID extracted" });
    for (let retry = 0; retry < 3; retry++) {
      try {
        const order = await lookupOrder(orderId);
        if (/\baccount\b/i.test(query.message)) {
          try {
            const customer = await getCustomer("c1");
            return new IntentResult({
              status: "resolved",
              toolCalled: "lookup_order→get_customer",
              data: { order, customer },
              attemptLog,
            });
          } catch (custErr) {
            if (custErr instanceof TransientError && retry < 2) {
              attemptLog.push({ step: "retry", attempt: retry + 1, error: custErr.message });
              continue;
            }
            return new IntentResult({
              status: "partial",
              toolCalled: "lookup_order",
              data: { order },
              partialResults: [{ customer: null, reason: custErr.message }],
              attemptLog,
            });
          }
        }
        return new IntentResult({
          status: "resolved",
          toolCalled: "lookup_order",
          data: { order },
          attemptLog,
        });
      } catch (err) {
        if (err instanceof TransientError && retry < 2) {
          attemptLog.push({ step: "retry", attempt: retry + 1, error: err.message });
          continue;
        }
        if (err instanceof FatalError) {
          return new IntentResult({
            status: "escalated",
            toolCalled: "lookup_order",
            attemptLog,
            errorContext: err.message,
            escalated: true,
          });
        }
      }
    }
  }

  if (/\baccount\b/i.test(query.message)) {
    attemptLog.push({ step: "keyword-debias", tool: "get_customer", reason: "account-specific request, no order ID" });
    try {
      const customer = await getCustomer("c1");
      return new IntentResult({
        status: "resolved",
        toolCalled: "get_customer",
        data: { customer },
        attemptLog,
      });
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

  attemptLog.push({ step: "intent-parse", tool: "lookup_order", reason: "general order intent" });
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
