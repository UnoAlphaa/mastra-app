import { createTool } from "@mastra/core/tools";
import {z} from "zod";
import { Repo } from "../utils/definitions";

export const githubTool = createTool({
  id: "github-tool",
  description: "A tool for interacting with the GitHub API",
  inputSchema : z.object({
    url:z.url().describe("The URL of the GitHub API endpoint to call, e.g. https://api.github.com/repos/{owner}/{repo}/issues"),
  }),
  outputSchema: z.object({
    name: z.string(),
    issues: z.number(),
    stars: z.number(),
    owner: z.string(),
    language: z.string(),
    description: z.string(),
  }),
  execute : async ({url})=>{
    const BASE_GITHUB_API_URL = "https://api.github.com";
   // Extract owner and repo from either a GitHub or GitHub API URL
  const match = url.match(/github\.com(?:\/repos)?\/([^/]+)\/([^/]+)/);
  if (!match) {
    throw new Error(`Invalid GitHub URL: ${url}`);
  }

  const [, userName, repo] = match;
  const repoApiFetchUrl = `${BASE_GITHUB_API_URL}/repos/${userName}/${repo}`;


    try {
        const response = await fetch(repoApiFetchUrl);
        if (!response.ok) {
            throw new Error(`GitHub API request failed with status ${response.status}`);
        }
        const data: Repo = await response.json();
        return {
            name: data.name,
            issues: data.open_issues,
            stars: data.stargazers_count,
            owner: data.owner.login,
            language: data.language,
            description: data.description || "",
        }
    } catch (e: any) {
        console.log("Error fetching GitHub repo data:", e);
        throw new Error(`Failed to fetch GitHub repo data: ${e.message}`);
    }
  },
});
