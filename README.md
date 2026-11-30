# VCR.AM for OpenClaw

Connects OpenClaw to [VCR.AM](https://vcr.am), a virtual cash register for Armenia. Your agent can issue sales, refunds and prepayments as fiscal receipts, look up receipts and read X/Z reports for the businesses on your VCR.AM account.

The plugin adds one MCP server, `vcr` (`https://vcr.am/mcp`). It runs no code of its own on your machine. The install screen lists exactly that: one MCP server and nothing else.

If you already added a server named `vcr` yourself (`openclaw mcp add vcr`), your entry wins over the plugin's. Remove it with `openclaw mcp unset vcr` to use the plugin's sign-in.

## Install

From the dashboard: **Settings -> Plugins**, find **VCR.AM**, install.

Or from the command line:

```bash
openclaw plugins install @blob-solutions/openclaw-vcr-am
```

## Sign in

Open the plugin's page (**Settings -> Plugins -> VCR.AM**) and choose **Sign in**. Sign in to VCR.AM and pick what the agent may do: read only, change settings, or issue receipts. The page shows **Connected** when it is done.

Sign-in works from the dashboard only; `openclaw mcp login` does not reach servers that a plugin declares. The dashboard must be open on the Gateway's loopback, HTTPS or Tailscale address.

Tools appear in the agent as `vcr__<tool>`, for example `vcr__account_whoami` or `vcr__sale_create`. Receipts are sent to the State Revenue Committee, so the agent asks you before issuing one.

## Sign out

**Accounts -> Sign out** on the plugin's page. Uninstalling the plugin also removes the saved sign-in. To revoke access from the VCR.AM side, open **Connected apps** in your VCR.AM settings (https://vcr.am/dashboard/settings).

## Support

support@vcr.am
