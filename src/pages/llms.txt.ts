import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import {
  SITE,
  MAIN_PAGES,
  POLICY_PAGES,
  SERVICE_GROUPS,
  AUTOMATION_INFRASTRUCTURE,
  collectRoutes,
  assertPathsExist,
} from '../lib/llms';
import { getMcpPlatformStats } from '../lib/mcp-platform';

// llms.txt is generated, not hand-written — see src/lib/llms.ts.
export const GET: APIRoute = async () => {
  const mcpStats = await getMcpPlatformStats();
  const routes = collectRoutes();

  const mainPaths = MAIN_PAGES.map((p) => p.path);
  const policyPaths = POLICY_PAGES.map((p) => p.path);
  const servicePaths = SERVICE_GROUPS.flatMap((g) => [
    g.path,
    ...g.items.map((i) => i.path),
  ]);

  // Fail the build rather than publish a URL that doesn't exist.
  assertPathsExist(routes, [...mainPaths, ...policyPaths, ...servicePaths]);

  const rawPosts = await getCollection('blog');
  const posts: CollectionEntry<'blog'>[] = [...rawPosts].sort(
    (a: CollectionEntry<'blog'>, b: CollectionEntry<'blog'>) =>
      String(b.data.date ?? '').localeCompare(String(a.data.date ?? '')),
  );
  // All posts are English at `/blog/<slug>/`.
  const postUrl = (post: CollectionEntry<'blog'>): string => {
    const slug = post.id.replace(/\.mdx?$/, '');
    return `${SITE}/blog/${slug}/`;
  };

  const L: string[] = [];
  L.push('# AsreSEO — asreseo.com');
  L.push('');
  L.push('> AsreSEO provides technical SEO, AI search optimization, marketing automation, content strategy, and web design.');
  L.push('');
  L.push('## Main Pages');
  L.push('');
  for (const p of MAIN_PAGES) L.push(`- [${p.label}](${SITE}${p.path})`);
  L.push('');
  for (const g of SERVICE_GROUPS) {
    L.push(`## ${g.en}`);
    L.push('');
    L.push(`- [${g.en} overview](${SITE}${g.path})`);
    for (const i of g.items) L.push(`- [${i.label}](${SITE}${i.path})`);
    L.push('');
  }
  L.push('## Educational Articles & Guides (Blog)');
  L.push('');
  for (const post of posts) {
    const title: string = post.data.title ?? post.id;
    const desc: string = post.data.excerpt ?? post.data.description ?? '';
    L.push(`- [${title}](${postUrl(post)})${desc ? `: ${desc}` : ''}`);
  }
  L.push('');
  L.push('## Automation & Engineering Infrastructure');
  L.push('');
  L.push(
    `- [${AUTOMATION_INFRASTRUCTURE.n8nInstance.label}](${AUTOMATION_INFRASTRUCTURE.n8nInstance.url}): ${AUTOMATION_INFRASTRUCTURE.n8nInstance.description}`,
  );
  L.push(
    `- [${AUTOMATION_INFRASTRUCTURE.mcpGateway.label}](${AUTOMATION_INFRASTRUCTURE.mcpGateway.url}): Edge SEO intelligence platform on Cloudflare Workers exposing ${mcpStats.counts.mcpTools} Model Context Protocol (MCP) tools across ${mcpStats.counts.profiles} profiles, ${mcpStats.counts.cdeMetaTools}-tool CDE Code Mode (${mcpStats.mcpEndpoints.cde}), and ${mcpStats.counts.agentSkills} portable agent skills connecting GSC, GA4, Bing, GBP, AI Visibility, CrUX, PageSpeed, and D1 SQL.`,
  );
  for (const node of AUTOMATION_INFRASTRUCTURE.customNodes) {
    L.push(`- [${node.name}](${node.url}): ${node.description}`);
  }
  L.push('');
  L.push('## Optional');
  L.push('');
  for (const p of POLICY_PAGES) L.push(`- [${p.label}](${SITE}${p.path})`);
  L.push('');

  return new Response(L.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
