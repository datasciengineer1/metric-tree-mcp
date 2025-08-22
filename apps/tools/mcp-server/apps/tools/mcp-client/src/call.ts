import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const argv = await yargs(hideBin(process.argv))
  .option("tool", { type: "string", demandOption: true, describe: "Tool name to call" })
  .option("input", { type: "string", demandOption: true, describe: "JSON input for the tool" })
  .option("command", { type: "string", default: "node", describe: "Command to run MCP server" })
  .option("args", { type: "array", describe: "Args vector for MCP server (e.g. ../mcp-server/dist/server.js)" })
  .help().argv;

const { tool, input, command, args } = argv as {
  tool: string; input: string; command: string; args?: string[];
};

let parsed: Record<string, any>;
try {
  parsed = JSON.parse(input);
} catch (e) {
  console.error("Invalid --input JSON:", e);
  process.exit(1);
}

const transport = new StdioClientTransport({
  command,
  args: (args as string[]) || ["../mcp-server/dist/server.js"],
  env: process.env
});

const client = new Client({ name: "metric-trees-mcp-client", version: "0.1.0" });

async function main() {
  await client.connect(transport);
  const res = await client.callTool({ name: tool, arguments: parsed });
  // Print tool content as plain text
  for (const c of res.content ?? []) {
    if (c.type === "text") {
      console.log(c.text);
    } else {
      console.log(JSON.stringify(c, null, 2));
    }
  }
  process.exit(0);
}

main().catch(err => {
  console.error("Call failed:", err);
  process.exit(1);
});
