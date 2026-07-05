export class Customer {
  constructor({ id, name, email, accounts = [] }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.accounts = accounts;
  }
}

export class Order {
  constructor({ id, customerId, item, status, placedAt }) {
    this.id = id;
    this.customerId = customerId;
    this.item = item;
    this.status = status;
    this.placedAt = placedAt;
  }
}

export class IntentResult {
  constructor({ status, toolCalled, data, partialResults = [], attemptLog = [], errorContext = null, escalated = false }) {
    this.status = status;
    this.toolCalled = toolCalled;
    this.data = data;
    this.partialResults = partialResults;
    this.attemptLog = attemptLog;
    this.errorContext = errorContext;
    this.escalated = escalated;
  }
}

export const TEST_CORPUS = [
  { id: 1, message: "I want to check my account for the order I placed yesterday", hasAccount: true, expectedTool: "lookup_order" },
  { id: 2, message: "I want to check on the order I placed yesterday", hasAccount: false, expectedTool: "lookup_order" },
  { id: 3, message: "Can you help me with my account settings?", hasAccount: true, expectedTool: "get_customer" },
  { id: 4, message: "Tell me about my recent orders please", hasAccount: false, expectedTool: "lookup_order" },
  { id: 5, message: "I need to update my account email address", hasAccount: true, expectedTool: "get_customer" },
  { id: 6, message: "Track order #45678 for me", hasAccount: false, expectedTool: "lookup_order" },
  { id: 7, message: "My account seems to have an issue with order #123", hasAccount: true, expectedTool: "lookup_order" },
  { id: 8, message: "What is the status of my last three orders?", hasAccount: false, expectedTool: "lookup_order" },
  { id: 9, message: "I want to close my account permanently", hasAccount: true, expectedTool: "get_customer" },
  { id: 10, message: "Show me my order history for this week", hasAccount: false, expectedTool: "lookup_order" },
];
