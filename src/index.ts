import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { readFileSync } from "node:fs";

import {z} from "zod";

const server = new McpServer({
    name: "game-asset-mcp",
    version: "1.0.0"
});

interface Asset {
    id: number;
    name: string;
    type: string;
    tags: string[];
    path: string;
}

server.registerTool(
    "search_assets",
    {
        description: "根据关键词搜索游戏素材",
        inputSchema: z.object({
            keyword: z.string()
        })
    },
    async ({ keyword }) => {
        const results = assets.filter(asset =>
            asset.name.includes(keyword) ||
            asset.type.includes(keyword) ||
            asset.tags.some(tag => tag.includes(keyword))
        );

        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(results)
                }
            ]
        };
    }
);

server.registerTool(
    "get_asset",
    {
        description: "根据素材ID获取游戏图片",
        inputSchema: z.object({
            id: z.number().int()
        })
    },
    async ({ id }) => {
        const asset = assets.find(a => a.id === id);

        if (!asset) {
            return {
                isError: true,
                content: [
                    {
                        type: "text",
                        text: "未找到该素材"
                    }
                ]
            };
        }

        const image = readFileSync(
            new URL(
                "../assets/" + asset.path,
                import.meta.url
            )
        );

        return {
            content: [
                {
                    type: "image",
                    data: image.toString("base64"),
                    mimeType: "image/png"
                }
            ]
        };
    }
);

const transport = new StdioServerTransport();
const assets:Asset[] = JSON.parse(
    readFileSync(
        new URL("../assets/catalog.json", import.meta.url),
        "utf-8"
    )
);

await server.connect(transport);

console.error("Game Asset MCP 启动成功！");