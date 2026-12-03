/**
 * Converts a `docker run ...` shell command into a clean `docker-compose.yml`.
 * Pure client-side parser with zero external dependencies.
 */

export interface DockerComposeResult {
  yaml: string;
  serviceName: string;
  image: string;
  warnings: string[];
}

function tokenize(command: string): string[] {
  const cleaned = command.replace(/\\\r?\n/g, ' ').trim();
  const tokens: string[] = [];
  let current = '';
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < cleaned.length; i += 1) {
    const ch = cleaned[i] ?? '';
    if (quote) {
      if (ch === quote) {
        quote = null;
      } else if (ch === '\\' && quote === '"' && i + 1 < cleaned.length) {
        current += cleaned[i + 1] ?? '';
        i += 1;
      } else {
        current += ch;
      }
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (/\s/.test(ch)) {
      if (current) {
        tokens.push(current);
        current = '';
      }
    } else {
      current += ch;
    }
  }
  if (current) tokens.push(current);
  return tokens;
}

function yamlStr(value: string): string {
  if (/[:#{}[\],&*?|>!%@`'"\s]/.test(value) || value === '' || /^(true|false|null|yes|no|\d+)$/i.test(value)) {
    return JSON.stringify(value);
  }
  return value;
}

export function dockerRunToCompose(command: string): DockerComposeResult {
  const tokens = tokenize(command);
  const warnings: string[] = [];

  let i = 0;
  if (tokens[i] === 'docker') i += 1;
  if (tokens[i] === 'container') i += 1;
  if (tokens[i] === 'run') i += 1;

  let containerName = '';
  let restart = '';
  let network = '';
  let workdir = '';
  let user = '';
  let entrypoint = '';
  let privileged = false;
  let tty = false;
  let stdinOpen = false;
  const ports: string[] = [];
  const volumes: string[] = [];
  const env: string[] = [];
  const envFiles: string[] = [];
  const labels: string[] = [];
  const extraHosts: string[] = [];

  let image = '';
  const cmdArgs: string[] = [];

  const nextVal = (flag: string): string => {
    const eq = flag.indexOf('=');
    if (eq !== -1) return flag.slice(eq + 1);
    i += 1;
    return tokens[i] ?? '';
  };

  for (; i < tokens.length; i += 1) {
    const tok = tokens[i];
    if (!tok) continue;
    if (image) {
      cmdArgs.push(tok);
      continue;
    }
    if (!tok.startsWith('-')) {
      image = tok;
      continue;
    }

    const flag = tok.split('=')[0];
    switch (flag) {
      case '-d':
      case '--detach':
      case '--rm':
        break;
      case '-it':
      case '-ti':
        stdinOpen = true;
        tty = true;
        break;
      case '-i':
      case '--interactive':
        stdinOpen = true;
        break;
      case '-t':
      case '--tty':
        tty = true;
        break;
      case '--privileged':
        privileged = true;
        break;
      case '--name':
        containerName = nextVal(tok);
        break;
      case '-p':
      case '--publish':
        ports.push(nextVal(tok));
        break;
      case '-v':
      case '--volume':
        volumes.push(nextVal(tok));
        break;
      case '-e':
      case '--env':
        env.push(nextVal(tok));
        break;
      case '--env-file':
        envFiles.push(nextVal(tok));
        break;
      case '--restart':
        restart = nextVal(tok);
        break;
      case '--network':
      case '--net':
        network = nextVal(tok);
        break;
      case '-w':
      case '--workdir':
        workdir = nextVal(tok);
        break;
      case '-u':
      case '--user':
        user = nextVal(tok);
        break;
      case '--entrypoint':
        entrypoint = nextVal(tok);
        break;
      case '-l':
      case '--label':
        labels.push(nextVal(tok));
        break;
      case '--add-host':
        extraHosts.push(nextVal(tok));
        break;
      default:
        warnings.push(`Ignored unsupported flag: ${flag}`);
        break;
    }
  }

  if (!image) {
    throw new Error('No Docker image was found. Make sure your command starts with `docker run`.');
  }

  const rawService =
    containerName ||
    ((image.split('/').pop() ?? 'app').split(':')[0] ?? 'app').replace(/[^a-zA-Z0-9_-]/g, '-');
  const serviceName = rawService || 'app';

  const lines: string[] = ['services:', `  ${serviceName}:`, `    image: ${yamlStr(image)}`];
  if (containerName) lines.push(`    container_name: ${yamlStr(containerName)}`);
  if (restart) lines.push(`    restart: ${yamlStr(restart)}`);
  if (workdir) lines.push(`    working_dir: ${yamlStr(workdir)}`);
  if (user) lines.push(`    user: ${yamlStr(user)}`);
  if (entrypoint) lines.push(`    entrypoint: ${yamlStr(entrypoint)}`);
  if (privileged) lines.push('    privileged: true');
  if (stdinOpen) lines.push('    stdin_open: true');
  if (tty) lines.push('    tty: true');

  const addList = (key: string, items: string[]) => {
    if (items.length === 0) return;
    lines.push(`    ${key}:`);
    for (const item of items) lines.push(`      - ${yamlStr(item)}`);
  };

  addList('ports', ports);
  addList('environment', env);
  addList('env_file', envFiles);
  addList('volumes', volumes);
  addList('labels', labels);
  addList('extra_hosts', extraHosts);

  if (cmdArgs.length > 0) {
    lines.push(`    command: ${yamlStr(cmdArgs.join(' '))}`);
  }
  if (network) {
    lines.push('    networks:');
    lines.push(`      - ${yamlStr(network)}`);
    lines.push('');
    lines.push('networks:');
    lines.push(`  ${network}:`);
    lines.push('    external: true');
  }

  return { yaml: lines.join('\n'), serviceName, image, warnings };
}
