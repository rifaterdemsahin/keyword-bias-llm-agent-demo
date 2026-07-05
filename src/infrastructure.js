export class TransientError extends Error {
  constructor(message) {
    super(message);
    this.name = "TransientError";
    this.recoverable = true;
  }
}

export class FatalError extends Error {
  constructor(message) {
    super(message);
    this.name = "FatalError";
    this.recoverable = false;
  }
}

export class NetworkTimeoutError extends TransientError {
  constructor() {
    super("Network timeout — retryable");
    this.name = "NetworkTimeoutError";
  }
}

export class AuthFailureError extends FatalError {
  constructor() {
    super("Authentication failure — unrecoverable without human intervention");
    this.name = "AuthFailureError";
  }
}

const CUSTOMERS = {
  c1: { id: "c1", name: "Alice Chen", email: "alice@example.com", accounts: ["savings", "checking"] },
  c2: { id: "c2", name: "Bob Martinez", email: "bob@example.com", accounts: ["credit"] },
};

const ORDERS = {
  "order-123": { id: "order-123", customerId: "c1", item: "Wireless Headphones", status: "shipped", placedAt: "2025-07-01" },
  "order-456": { id: "order-456", customerId: "c2", item: "USB-C Hub", status: "processing", placedAt: "2025-07-02" },
  "order-789": { id: "order-789", customerId: "c1", item: "Mechanical Keyboard", status: "delivered", placedAt: "2025-06-28" },
};

let callCount = 0;

export function resetCallCount() {
  callCount = 0;
}

export function getCallCount() {
  return callCount;
}

export async function getCustomer(customerId, shouldFail = false) {
  callCount++;
  if (shouldFail) {
    if (callCount % 3 === 0) throw new NetworkTimeoutError();
    if (callCount % 5 === 0) throw new AuthFailureError();
  }
  await sleep(30);
  const customer = CUSTOMERS[customerId];
  if (!customer) throw new FatalError(`Customer ${customerId} not found`);
  return customer;
}

export async function lookupOrder(orderId, shouldFail = false) {
  callCount++;
  if (shouldFail) {
    if (callCount % 4 === 0) throw new NetworkTimeoutError();
  }
  await sleep(25);
  const order = ORDERS[orderId];
  if (!order) throw new FatalError(`Order ${orderId} not found`);
  return order;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
