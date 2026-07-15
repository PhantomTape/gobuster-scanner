export interface GobusterResult {
  id: string;
  target: string;
  mode: 'dir' | 'dns' | 'vhost' | 'fuzz';
  startTime: Date;
  endTime?: Date;
  duration?: number;
  findings: GobusterFinding[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface GobusterFinding {
  id: string;
  path: string;
  statusCode: number;
  size?: number;
  url: string;
  timestamp: Date;
}

export interface GobusterOptions {
  target: string;
  mode?: 'dir' | 'dns' | 'vhost' | 'fuzz';
  wordlist?: string;
  extensions?: string;
  statusCodes?: string;
  threads?: number;
  timeout?: number;
  followRedirect?: boolean;
  verbose?: boolean;
}


