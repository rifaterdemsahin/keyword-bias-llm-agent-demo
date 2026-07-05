export const narrationScripts = [
  {
    id: "scene1",
    selector: "#scene1",
    text: "When customers say account, LLMs override tool descriptions with base training bias.",
    duration: 4000,
  },
  {
    id: "scene2",
    selector: "#scene2",
    text: "The naive agent calls getCustomer 78% of the time when it sees the word account.",
    duration: 4000,
  },
  {
    id: "scene3",
    selector: "#scene3",
    text: "The resilient agent parses intent first, not keywords. It tries lookup order before escalating.",
    duration: 4000,
  },
  {
    id: "scene4",
    selector: "#scene4",
    text: "Resilient routing reduces unnecessary API calls by sixty percent and blocks escalation.",
    duration: 4000,
  },
  {
    id: "scene5",
    selector: "#scene5",
    text: "Design agents for semantic robustness. Don't let keywords override intent parsing.",
    duration: 4000,
  },
];
