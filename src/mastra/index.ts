
import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { DuckDBStore } from "@mastra/duckdb";
import { MastraCompositeStore } from '@mastra/core/storage';
import { Observability, DefaultExporter, CloudExporter, SensitiveDataFilter } from '@mastra/observability';
import { weatherWorkflow } from './workflows/weather-workflow';
import { weatherAgent } from './agents/weather-agent';
import { githubAgent } from './agents/github-agent';
import { toolCallAppropriatenessScorer, completenessScorer, translationScorer } from './scorers/weather-scorer';
import { registerApiRoute } from '@mastra/core/server';
import { VercelDeployer } from '@mastra/deployer-vercel';
import { landingHtml } from './landing';

export const mastra = new Mastra({
  deployer: new VercelDeployer(),
  server: {
    apiRoutes: [
      registerApiRoute('/', {
        method: 'GET',
        requiresAuth: false,
        handler: async (c) => c.html(landingHtml),
      }),
    ],
  },
  workflows: { weatherWorkflow },
  agents: { weatherAgent, githubAgent },
  scorers: { toolCallAppropriatenessScorer, completenessScorer, translationScorer },
  storage: new LibSQLStore({
  id: "mastra-storage",
  url: process.env.LIBSQL_URL || ':memory:',
  authToken: process.env.LIBSQL_TOKEN,
}),
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
  }),
  observability: new Observability({
    configs: {
      default: {
        serviceName: 'mastra',
        exporters: [
          new DefaultExporter(), // Persists traces to storage for Mastra Studio
          new CloudExporter(), // Sends traces to Mastra Cloud (if MASTRA_CLOUD_ACCESS_TOKEN is set)
        ],
        spanOutputProcessors: [
          new SensitiveDataFilter(), // Redacts sensitive data like passwords, tokens, keys
        ],
      },
    },
  }),
});
