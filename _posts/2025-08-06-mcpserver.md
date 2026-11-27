---
title: "A simple MCP server in C#"
description: "Build a local Model Context Protocol server, connect the inspector, and explore the tools it exposes."
topics: [AI tooling, "C# & .NET"]
code_url: https://github.com/jayachithra/weathermcpserver
redirect_from:
  - /assets/blogs/mcpserver.html
---

## Introduction

Sharing my learning on creating a simple MCP server in C#, running it locally, and inspecting it using the inspector tool.

## Step-by-step guide {#setup}

1. Create a simple MCP server for a Weather API following the [C# server quickstart](https://modelcontextprotocol.io/quickstart/server#c%23), or clone the [Weather MCP server repository](https://github.com/jayachithra/weathermcpserver).
2. Start the inspector using the following command. The Node.js prerequisite noted for this setup is `^22.7.5`.

   ```bash
   npx @modelcontextprotocol/inspector
   ```

3. From within the MCP server folder, run:

   ```bash
   npx @modelcontextprotocol/inspector dotnet run
   ```

   This opens the inspector UI in your browser.
4. Click **Connect**, go to **Tools** in the top panel, then click **List Tools**. You should see the tools provided by the MCP server.

## Inside the inspector {#inspector}

{% include figure.html src="/assets/img/mcp1.jpg" alt="MCP Inspector connected to the weather server, showing the available tools." caption="The MCP Inspector tool interface. Open the image to see it at full size." width=1681 height=805 %}
