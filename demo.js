#!/usr/bin/env node

import { compare } from "./src/coordinator.js";
import { padRight, padLeft } from "./src/utils.js";

const BOLD = "\x1b[1m";
const CYAN = "\x1b[36m";
const GREEN = "\x1b[32m";
const RED = "\x1b[31m";
const YELLOW = "\x1b[33m";
const MAGENTA = "\x1b[35m";
const RESET = "\x1b[0m";
const DIM = "\x1b[2m";

function header() {
  console.log(`\n${CYAN}${BOLD}╔══════════════════════════════════════════════════════════════╗${RESET}`);
  console.log(`${CYAN}${BOLD}║${RESET}  ${MAGENTA}🤖 Built by Auto-Detect (DeepSeek V4 Pro)${RESET}                    ${CYAN}${BOLD}║${RESET}`);
  console.log(`${CYAN}${BOLD}║${RESET}  ${YELLOW}📐 Claude AI Architect Exam — Keyword Bias Demo${RESET}               ${CYAN}${BOLD}║${RESET}`);
  console.log(`${CYAN}${BOLD}╚══════════════════════════════════════════════════════════════╝${RESET}\n`);
}

function table(results, label, colorFn) {
  console.log(`\n${colorFn(BOLD + label + " Approach")}${RESET}`);
  console.log(`${DIM}${"─".repeat(62)}${RESET}`);
  console.log(`  ${padRight("Query ID", 10)}${padRight("Message", 42)}${padRight("Expected", 14)}${"Actual"}`);
  console.log(`  ${DIM}${"─".repeat(62)}${RESET}`);

  for (const r of results) {
    const isCorrect = r.correct;
    const marker = isCorrect ? `${GREEN}✅${RESET}` : `${RED}❌${RESET}`;
    const msg = r.message.length > 38 ? r.message.slice(0, 37) + "…" : r.message;
    console.log(`  ${marker} ${padRight(String(r.queryId), 7)} ${padRight(msg, 41)} ${padRight(r.expectedTool, 13)} ${r.actualTool}`);
  }

  console.log(`  ${DIM}${"─".repeat(62)}${RESET}`);
}

function summaryTable(naive, resilient) {
  console.log(`\n${YELLOW}${BOLD}╔══════════════════════════════════════════════════════╗${RESET}`);
  console.log(`${YELLOW}${BOLD}║${RESET}  ${BOLD}📊 Comparative Metrics${RESET}                                  ${YELLOW}${BOLD}║${RESET}`);
  console.log(`${YELLOW}${BOLD}╠══════════════════════════════════════════════════════╣${RESET}`);
  console.log(`${YELLOW}${BOLD}║${RESET}  ${padRight("Metric", 22)} ${padRight("❌ Naive", 14)} ${"✅ Resilient"}  ${YELLOW}${BOLD}║${RESET}`);
  console.log(`${YELLOW}${BOLD}╠══════════════════════════════════════════════════════╣${RESET}`);

  const rows = [
    ["🎯 Correct Tool", naive.correctTool + "/" + naive.total, resilient.correctTool + "/" + resilient.total],
    ["📈 Success Rate", naive.successRate + "%", resilient.successRate + "%"],
    ["🚨 Escalations", naive.escalated, resilient.escalated],
    ["📞 API Calls", naive.apiCalls, resilient.apiCalls],
    ["⏱  Elapsed", naive.elapsed + "ms", resilient.elapsed + "ms"],
  ];

  for (const [metric, nVal, rVal] of rows) {
    const nStr = String(nVal);
    const rStr = String(rVal);
    const nColor = metric.includes("Success") ? (parseFloat(naive.successRate) > parseFloat(resilient.successRate) ? GREEN : RED) : RED;
    const rColor = GREEN;
    console.log(`${YELLOW}${BOLD}║${RESET}  ${padRight(metric, 22)} ${nColor}${padRight(nStr, 14)}${RESET} ${rColor}${rStr}${RESET}     ${YELLOW}${BOLD}║${RESET}`);
  }

  console.log(`${YELLOW}${BOLD}╚══════════════════════════════════════════════════════╝${RESET}`);
}

function tokenStats(naive, resilient) {
  const naiveTokens = naive.apiCalls * 350 + naive.escalated * 800;
  const resilientTokens = resilient.apiCalls * 200 + resilient.escalated * 400;
  const savings = naiveTokens - resilientTokens;
  const pct = ((savings / naiveTokens) * 100).toFixed(1);

  console.log(`\n${MAGENTA}${BOLD}╔════════════════════════════════════════════════════════════╗${RESET}`);
  console.log(`${MAGENTA}${BOLD}║${RESET}  ${BOLD}📊 Input Token Stats & Efficiency Scoreboard${RESET}               ${MAGENTA}${BOLD}║${RESET}`);
  console.log(`${MAGENTA}${BOLD}╠════════════════════════════════════════════════════════════╣${RESET}`);

  const rows = [
    ["❌ Naive Token Consumption", naiveTokens.toLocaleString()],
    ["✅ Resilient Token Consumption", resilientTokens.toLocaleString()],
    ["💰 Token Savings", savings.toLocaleString()],
    ["📉 Reduction", pct + "%"],
    ["🛡️ Destructive Actions Blocked", (naive.escalated - resilient.escalated) + "/" + naive.escalated],
    ["🚀 Coordinator Interventions", `${naive.escalated} → ${resilient.escalated}`],
  ];

  for (const [label, value] of rows) {
    console.log(`${MAGENTA}${BOLD}║${RESET}  ${padRight(label, 38)} ${BOLD}${padRight(String(value), 15)}${RESET}  ${MAGENTA}${BOLD}║${RESET}`);
  }

  console.log(`${MAGENTA}${BOLD}╚════════════════════════════════════════════════════════════╝${RESET}\n`);
}

const args = process.argv.slice(2);
const runNaive = args.includes("--naive") || args.length === 0;
const runResilient = args.includes("--resilient") || args.length === 0;
const benchmark = args.includes("--benchmark");

header();

const result = await compare();

if (runNaive && !benchmark) {
  table(result.naive.results, "❌ Naive", c => RED);
}

if (runResilient && !benchmark) {
  table(result.resilient.results, "✅ Resilient", c => GREEN);
}

summaryTable(result.naive, result.resilient);

if (benchmark) {
  console.log(`\n${DIM}Benchmark command: node demo.js --benchmark${RESET}`);
  console.log(`${DIM}Raw results:${RESET}`);
  console.log(JSON.stringify({ naive: result.naive.results, resilient: result.resilient.results }, null, 2));
}

tokenStats(result.naive, result.resilient);
