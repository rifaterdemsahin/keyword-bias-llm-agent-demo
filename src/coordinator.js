import { resetCallCount, getCallCount } from "./infrastructure.js";
import * as naive from "./subagent-naive.js";
import * as resilient from "./subagent-resilient.js";
import { TEST_CORPUS } from "./domain.js";
import { sleep } from "./utils.js";

async function runScenario(subagent, corpus, label) {
  resetCallCount();
  const results = [];
  const startTime = performance.now();

  for (const query of corpus) {
    const result = await subagent.resolveIntent(query);
    const correctTool = query.expectedTool;
    const actualTool = result.toolCalled.split("→")[0];
    results.push({
      queryId: query.id,
      message: query.message,
      expectedTool: correctTool,
      actualTool,
      correct: actualTool === correctTool,
      escalated: result.escalated || false,
      status: result.status,
      attempts: result.attemptLog.length,
    });
    await sleep(10);
  }

  const elapsed = performance.now() - startTime;
  const apiCalls = getCallCount();

  return { label, results, elapsed, apiCalls };
}

export async function compare() {
  const naiveResult = await runScenario(naive, TEST_CORPUS, "Naive");
  await sleep(50);
  const resilientResult = await runScenario(resilient, TEST_CORPUS, "Resilient");

  const naiveCorrect = naiveResult.results.filter(r => r.correct).length;
  const resilientCorrect = resilientResult.results.filter(r => r.correct).length;
  const naiveEscalated = naiveResult.results.filter(r => r.escalated).length;
  const resilientEscalated = resilientResult.results.filter(r => r.escalated).length;

  return {
    naive: {
      total: TEST_CORPUS.length,
      correctTool: naiveCorrect,
      wrongTool: TEST_CORPUS.length - naiveCorrect,
      successRate: ((naiveCorrect / TEST_CORPUS.length) * 100).toFixed(1),
      escalated: naiveEscalated,
      apiCalls: naiveResult.apiCalls,
      elapsed: naiveResult.elapsed.toFixed(1),
      results: naiveResult.results,
    },
    resilient: {
      total: TEST_CORPUS.length,
      correctTool: resilientCorrect,
      wrongTool: TEST_CORPUS.length - resilientCorrect,
      successRate: ((resilientCorrect / TEST_CORPUS.length) * 100).toFixed(1),
      escalated: resilientEscalated,
      apiCalls: resilientResult.apiCalls,
      elapsed: resilientResult.elapsed.toFixed(1),
      results: resilientResult.results,
    },
  };
}
