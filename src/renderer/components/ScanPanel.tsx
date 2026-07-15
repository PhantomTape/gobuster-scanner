import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('https://example.com');
  const [mode, setMode] = useState<'dir' | 'dns' | 'vhost' | 'fuzz'>('dir');
  const [wordlist, setWordlist] = useState('');
  const [extensions, setExtensions] = useState('');
  const [statusCodes, setStatusCodes] = useState('200,204,301,302,307,401,403');
  const [threads, setThreads] = useState(10);
  const [timeout, setTimeout] = useState(10);
  const [followRedirect, setFollowRedirect] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        mode,
        wordlist: wordlist || undefined,
        extensions: extensions || undefined,
        statusCodes: statusCodes || undefined,
        threads: threads > 0 ? threads : undefined,
        timeout: timeout > 0 ? timeout : undefined,
        followRedirect
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">Gobuster Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target URL</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="https://example.com" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Mode</label>
          <select value={mode} onChange={(e) => setMode(e.target.value as 'dir' | 'dns' | 'vhost' | 'fuzz')} className="glass-input neon-input" disabled={isScanning}>
            <option value="dir">Directory</option>
            <option value="dns">DNS</option>
            <option value="vhost">Virtual Host</option>
            <option value="fuzz">Fuzz</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Wordlist File (optional)</label>
          <input type="text" value={wordlist} onChange={(e) => setWordlist(e.target.value)} placeholder="/path/to/wordlist.txt" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Extensions (comma-separated, optional)</label>
          <input type="text" value={extensions} onChange={(e) => setExtensions(e.target.value)} placeholder="php,html,js" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Status Codes</label>
          <input type="text" value={statusCodes} onChange={(e) => setStatusCodes(e.target.value)} placeholder="200,204,301,302" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Threads: {threads}</label>
          <input type="range" min="1" max="100" value={threads} onChange={(e) => setThreads(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Timeout: {timeout}s</label>
          <input type="range" min="1" max="60" value={timeout} onChange={(e) => setTimeout(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" checked={followRedirect} onChange={(e) => setFollowRedirect(e.target.checked)} disabled={isScanning} className="neon-checkbox" />
            <span>Follow Redirects</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start Gobuster Scan'}
        </button>
      </form>
    </div>
  );
};
