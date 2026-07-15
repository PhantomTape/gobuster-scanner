import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <h2 className="panel-title">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No Results Yet</h3>
          <p>Start a Gobuster scan to see directory/file findings here.</p>
        </div>
      </div>
    );
  }

  const findingsByStatus = result.findings?.reduce((acc: any, f: any) => {
    acc[f.statusCode] = (acc[f.statusCode] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="results-panel glass-panel">
      <h2 className="panel-title">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {result.duration} seconds
          </div>
        )}
        {result.findings && (
          <div className="summary-item">
            <strong>Findings:</strong> {result.findings.length}
          </div>
        )}
        {Object.keys(findingsByStatus).length > 0 && (
          <div className="summary-item">
            <strong>Status Codes:</strong>
            {Object.entries(findingsByStatus).map(([code, count]: [string, any]) => (
              <span key={code} className="status-badge" style={{ marginLeft: '10px' }}>
                {code}: {count}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.findings && result.findings.length > 0 ? (
          <div className="findings-section">
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Findings</h3>
            <div className="findings-list" style={{ maxHeight: '500px', overflowY: 'auto' }}>
              {result.findings.map((finding: any, index: number) => (
                <div key={index} className="finding-card glass-card">
                  <div className="finding-header">
                    <div className="finding-path">{finding.path}</div>
                    <div className={`finding-status status-${finding.statusCode}`}>
                      {finding.statusCode}
                    </div>
                  </div>
                  <div className="finding-details">
                    <div className="detail-row">
                      <span className="detail-label">URL:</span>
                      <span className="detail-value">{finding.url}</span>
                    </div>
                    {finding.size !== undefined && (
                      <div className="detail-row">
                        <span className="detail-label">Size:</span>
                        <span className="detail-value">{finding.size} bytes</span>
                      </div>
                    )}
                    <div className="detail-row">
                      <span className="detail-label">Timestamp:</span>
                      <span className="detail-value">{new Date(finding.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📁</div>
            <h3>No Findings</h3>
            <p>No directories or files found matching the criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};
