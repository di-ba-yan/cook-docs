import fs from 'fs/promises';
import path from 'path';

type ImportOptions = {
  source: string;
  target: string;
  slugBase?: string;
};

const args = parseArgs(process.argv.slice(2));
const projectRoot = process.cwd();
const defaultSource = path.resolve(projectRoot, '../../lhqs-docs/做饭指南');

const options: ImportOptions = {
  source: args.source ? path.resolve(projectRoot, args.source) : defaultSource,
  target: args.target ? path.resolve(projectRoot, args.target) : path.join(projectRoot, 'docs'),
  slugBase: args.slugBase?.replace(/\/$/, ''),
};

void importDocs(options);

async function importDocs({source, target, slugBase}: ImportOptions) {
  const sourceStat = await fs.stat(source).catch(() => null);
  if (!sourceStat || !sourceStat.isDirectory()) {
    throw new Error(`Source folder not found: ${source}`);
  }

  await fs.rm(target, {recursive: true, force: true});
  await copyNode(source, target, {sourceRoot: source, slugBase});

  console.log(`Imported markdown from ${source} -> ${target}`);
}

async function copyNode(
  from: string,
  to: string,
  {sourceRoot, slugBase}: {sourceRoot: string; slugBase?: string},
) {
  const stat = await fs.stat(from);
  if (stat.isDirectory()) {
    await fs.mkdir(to, {recursive: true});
    const entries = await fs.readdir(from);
    for (const entry of entries) {
      const srcPath = path.join(from, entry);
      const destPath = path.join(to, entry);
      await copyNode(srcPath, destPath, {sourceRoot, slugBase});
    }
    return;
  }

  if (stat.isFile() && isMarkdown(from)) {
    await processMarkdown(from, to, {sourceRoot, slugBase});
    return;
  }

  await fs.mkdir(path.dirname(to), {recursive: true});
  await fs.copyFile(from, to);
}

async function processMarkdown(
  filePath: string,
  destPath: string,
  {sourceRoot, slugBase}: {sourceRoot: string; slugBase?: string},
) {
  const raw = await fs.readFile(filePath, 'utf8');
  const relative = path.relative(sourceRoot, filePath);
  const normalizedRelative = normalizeRelativePath(relative);
  const cleanPath = normalizedRelative.replace(/\.mdx?$/i, '');
  const slug = buildSlug(cleanPath, slugBase);
  const id = cleanPath.replace(/\//g, '-');
  const title = extractTitle(raw) ?? path.basename(cleanPath);
  const destFileName = `${path.basename(cleanPath)}.md`;
  const finalDest = path.join(path.dirname(destPath), destFileName);

  const hasFrontMatter = raw.trimStart().startsWith('---');
  const content = hasFrontMatter ? raw : addFrontMatter({id, title, slug, content: raw});

  await fs.mkdir(path.dirname(finalDest), {recursive: true});
  await fs.writeFile(finalDest, content, 'utf8');
}

function addFrontMatter({
  id,
  title,
  slug,
  content,
}: {
  id: string;
  title: string;
  slug: string;
  content: string;
}) {
  const frontMatter = ['---', `id: ${id}`, `title: ${title}`, `sidebar_label: ${title}`, `slug: ${slug}`, '---', ''];
  return `${frontMatter.join('\n')}${content}`;
}

function extractTitle(content: string) {
  const match = content.match(/^\s*#\s+(.+)$/m);
  return match ? match[1].trim() : undefined;
}

function isMarkdown(filePath: string) {
  return /\.(md|mdx)$/i.test(filePath);
}

function normalizeRelativePath(relativePath: string) {
  const normalized = relativePath.replace(/\\/g, '/');
  const withoutExt = normalized.replace(/\.mdx?$/i, '');
  if (withoutExt.endsWith('/README')) {
    return `${withoutExt.slice(0, -'README'.length)}index.md`.replace(/\/$/, '/index.md');
  }
  if (withoutExt === 'README') {
    return 'index.md';
  }
  return `${withoutExt}.md`;
}

function buildSlug(pathWithoutExt: string, slugBase?: string) {
  const basePath = slugBase ? `/${slugBase.replace(/^\//, '')}` : '';
  return pathWithoutExt === 'index' ? `${basePath || '/'}` : `${basePath}/${pathWithoutExt}`;
}

function parseArgs(argv: string[]) {
  const result: Record<string, string> = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith('--')) continue;
    const key = arg.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith('--')) {
      result[key] = next;
      i += 1;
    } else {
      result[key] = 'true';
    }
  }
  return result;
}
