export function buildPrompt(messages) {
  let prompt = "<s>";
  messages.forEach((msg) => {
    if (msg.role === "user") {
      prompt += `[INST] ${msg.content} [/INST]`;
    } else {
      prompt += ` ${msg.content} </s><s>`;
    }
  });
  return prompt;
}
