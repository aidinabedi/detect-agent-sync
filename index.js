"use strict";

function detectAgent(envVars) {
  if (envVars && typeof envVars !== "object") {
    throw new Error("Invalid argument: envVars must be an object");
  }

  if (!envVars) {
    if (typeof process !== "object" || typeof process.env !== "object") {
      throw new Error("Environment variables not available");
    }
    envVars = process.env;
  }

  function env(name) {
    const value = envVars[name];
    return typeof value === "string" ? value.trim() : "";
  }

  const aiAgent = env("AI_AGENT");
  if (aiAgent) {
    return aiAgent;
  }

  if (env("ANTIGRAVITY_AGENT") || env("ANTIGRAVITY_CLI_ALIAS")) {
    return "antigravity";
  }

  if (env("AUGMENT_AGENT")) {
    return "augment";
  }

  if (env("CLAUDECODE") || env("CLAUDE_CODE") || env("CLAUDE_CODE_ENTRYPOINT") || env("CLAUDE_CODE_CHILD_SESSION") || env("CLAUDE_CODE_SESSION_ID") || env("CLAUDE_CODE_EXECPATH")) {
    return "claude-code";
  }

  if (env("CLINE_ACTIVE")) {
    return "cline";
  }

  if (env("CODEX_SANDBOX") || env("CODEX_CI") || env("CODEX_THREAD_ID") || env("CODEX_SANDBOX_NETWORK_DISABLED")) {
    return "codex";
  }

  if (env("CURSOR_AGENT") || env("CURSOR_TRACE_ID") || env("CURSOR_EXTENSION_HOST_ROLE") === "agent-exec") {
    return "cursor";
  }

  if (env("DEVIN_API_KEY") || env("DEVIN_SESSION_ID")) {
    return "devin";
  }

  if (env("GEMINI_CLI") || env("GEMINI_CLI_HOME") || env("GEMINI_CLI_SURFACE") || env("GEMINI_MODEL")) {
    return "gemini";
  }

  if (env("COPILOT_CLI") || env("COPILOT_AGENT_SESSION_ID") || env("COPILOT_MODEL") || env("COPILOT_ALLOW_ALL") || env("COPILOT_GITHUB_TOKEN")) {
    return "github-copilot";
  }

  if (env("GOOSE_PROVIDER")) {
    return "goose";
  }

  if (env("JUNIE_DATA") || env("JUNIE_SHIM_PATH")) {
    return "junie";
  }

  if (env("KIRO_AGENT")) {
    return "kiro";
  }

  if (env("OPENCLAW_SHELL")) {
    return "openclaw";
  }

  if (env("OPENCODE") || env("OPENCODE_CLIENT")) {
    return "opencode";
  }

  if (env("PI_CODING_AGENT")) {
    return "pi";
  }

  if (env("REPL_ID")) {
    return "replit";
  }

  return undefined;
}

module.exports = detectAgent;
