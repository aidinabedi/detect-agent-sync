export interface EnvVars {
  [key: string]: string | undefined;
}

declare function detectAgent(envVars?: EnvVars): string | undefined;

export = detectAgent;
