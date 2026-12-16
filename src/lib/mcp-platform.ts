export interface McpPlatformStats {
  name: string;
  host: string;
  showcaseUrl: string;
  showcaseEmbedUrl: string;
  mcpEndpoints: {
    cde: string;
    hybrid: string;
    full: string;
  };
  counts: {
    mcpTools: number;
    cdeMetaTools: number;
    profiles: number;
    agentSkills: number;
    routeModules: number;
    reportPresets: number;
  };
  profiles: readonly string[];
}

export const FALLBACK_MCP_PLATFORM: McpPlatformStats = {
  name: 'Asre SEO Command Center & MCP Gateway',
  host: 'mcp.asreseo.com',
  showcaseUrl: 'https://mcp.asreseo.com/showcase',
  showcaseEmbedUrl: 'https://mcp.asreseo.com/showcase/?embed=1',
  mcpEndpoints: {
    cde: 'https://mcp.asreseo.com/mcp/cde',
    hybrid: 'https://mcp.asreseo.com/mcp/hybrid',
    full: 'https://mcp.asreseo.com/mcp',
  },
  counts: {
    mcpTools: 104,
    cdeMetaTools: 2,
    profiles: 12,
    agentSkills: 29,
    routeModules: 31,
    reportPresets: 14,
  },
  profiles: [
    'gsc',
    'ga4',
    'bing',
    'gbp',
    'geo',
    'audit',
    'dataforseo',
    'intelligence',
    'cms',
    'agency',
    'reports',
    'system',
  ],
};

let cachedStatsPromise: Promise<McpPlatformStats> | null = null;

function isPositiveInt(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0;
}

function isHttpsUrl(value: unknown): value is string {
  return typeof value === 'string' && value.startsWith('https://');
}

function isValidPlatformStats(data: unknown): data is McpPlatformStats {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Partial<McpPlatformStats>;
  const counts = candidate.counts;
  const endpoints = candidate.mcpEndpoints;
  return Boolean(
    typeof candidate.name === 'string' &&
      candidate.name.length > 0 &&
      typeof candidate.host === 'string' &&
      candidate.host.length > 0 &&
      isHttpsUrl(candidate.showcaseUrl) &&
      isHttpsUrl(candidate.showcaseEmbedUrl) &&
      endpoints &&
      isHttpsUrl(endpoints.cde) &&
      isHttpsUrl(endpoints.hybrid) &&
      isHttpsUrl(endpoints.full) &&
      counts &&
      isPositiveInt(counts.mcpTools) &&
      isPositiveInt(counts.cdeMetaTools) &&
      isPositiveInt(counts.profiles) &&
      isPositiveInt(counts.agentSkills) &&
      isPositiveInt(counts.routeModules) &&
      isPositiveInt(counts.reportPresets) &&
      Array.isArray(candidate.profiles) &&
      candidate.profiles.every((p) => typeof p === 'string' && p.length > 0)
  );
}

/**
 * Fetches canonical platform stats once per Astro build from mcp.asreseo.com,
 * falling back cleanly to verified offline defaults if unreachable.
 */
export function getMcpPlatformStats(): Promise<McpPlatformStats> {
  if (!cachedStatsPromise) {
    cachedStatsPromise = (async () => {
      try {
        const res = await fetch('https://mcp.asreseo.com/api/public/platform-stats', {
          headers: { Accept: 'application/json' },
          signal: AbortSignal.timeout(4000),
        });
        if (!res.ok) return FALLBACK_MCP_PLATFORM;
        const json: unknown = await res.json();
        return isValidPlatformStats(json) ? json : FALLBACK_MCP_PLATFORM;
      } catch {
        return FALLBACK_MCP_PLATFORM;
      }
    })();
  }
  return cachedStatsPromise;
}
