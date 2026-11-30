import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";

// Everything this plugin brings is declared in openclaw.plugin.json: the
// VCR.AM MCP server, signed in with OAuth from the plugin's page. OpenClaw
// only loads native plugins that have an entry, so this one registers nothing.
export default definePluginEntry({
  id: "vcr-am",
  name: "VCR.AM",
  description: "Armenian fiscal receipts through your VCR.AM account.",
  register() {},
});
