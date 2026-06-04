import { useState } from 'react';
import './EnvironmentDashboard.css';

/* globals __ENV__, __API_URL__, __DEBUG__ */

export default function EnvironmentDashboard() {
  const [expanded, setExpanded] = useState(false);

  const envConfig = {
    development: {
      port: 3000,
      command: 'npm run dev',
      debug: true,
      color: '#10b981',
      description: 'Local development with hot reload, fast refresh & source maps',
      features: ['✓ Hot Module Reload', '✓ Source Maps', '✓ Fast Refresh', '✓ Full Debugging']
    },
    test: {
      port: 3001,
      command: 'npm run test',
      debug: true,
      color: '#3b82f6',
      description: 'Testing environment with debugging enabled on separate port',
      features: ['✓ Hot Module Reload', '✓ Source Maps', '✓ Testing Port', '✓ Debug Logging']
    },
    production: {
      port: 80,
      command: 'npm run start:prod',
      debug: false,
      color: '#ef4444',
      description: 'Production-optimized build with Nginx, minified code & no debug',
      features: ['✓ Minified Code', '✓ Asset Compression', '✓ Nginx Server', '✓ No Debug Info']
    }
  };

  const currentEnv = __ENV__;
  const currentConfig = envConfig[currentEnv] || envConfig.development;

  return (
    <div className="dashboard-container">
      {/* Main Status Card */}
      <div className="status-card" style={{ borderLeft: `6px solid ${currentConfig.color}` }}>
        <div className="status-header">
          <div className="env-badge" style={{ backgroundColor: currentConfig.color }}>
            {currentEnv.toUpperCase()}
          </div>
          <h1>Environment Dashboard</h1>
        </div>

        <div className="current-info">
          <p className="description">{currentConfig.description}</p>
          
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Port</span>
              <span className="value">{currentConfig.port}</span>
            </div>
            <div className="info-item">
              <span className="label">Command</span>
              <span className="value code">{currentConfig.command}</span>
            </div>
            <div className="info-item">
              <span className="label">Debug Mode</span>
              <span className="value">{currentConfig.debug ? '✓ ON' : '✗ OFF'}</span>
            </div>
            <div className="info-item">
              <span className="label">API URL</span>
              <span className="value code">{__API_URL__}</span>
            </div>
          </div>

          <div className="features">
            <h3>Features</h3>
            <div className="features-list">
              {currentConfig.features.map((feature, i) => (
                <span key={i} className="feature-tag">{feature}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button 
        className="toggle-btn"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? '▼ Hide Comparison' : '▶ Show All Environments'}
      </button>

      {/* Comparison Section */}
      {expanded && (
        <div className="comparison-section">
          <h2>Environment Comparison</h2>
          
          <div className="env-cards">
            {Object.entries(envConfig).map(([env, config]) => (
              <div 
                key={env}
                className={`env-card ${env === currentEnv ? 'active' : ''}`}
                style={{ borderTop: `4px solid ${config.color}` }}
              >
                <div className="card-header" style={{ color: config.color }}>
                  <h3>{env.charAt(0).toUpperCase() + env.slice(1)}</h3>
                  <span className="env-type">{env.toUpperCase()}</span>
                </div>

                <div className="card-content">
                  <table className="config-table">
                    <tbody>
                      <tr>
                        <td><strong>Port</strong></td>
                        <td>{config.port}</td>
                      </tr>
                      <tr>
                        <td><strong>Run Command</strong></td>
                        <td><code>{config.command}</code></td>
                      </tr>
                      <tr>
                        <td><strong>Debug</strong></td>
                        <td>{config.debug ? '✓ Enabled' : '✗ Disabled'}</td>
                      </tr>
                      <tr>
                        <td><strong>Purpose</strong></td>
                        <td>{config.description}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {env === currentEnv && <div className="active-badge">Currently Running</div>}
              </div>
            ))}
          </div>

          {/* Docker Commands */}
          <div className="docker-section">
            <h2>Docker Commands</h2>
            <div className="command-grid">
              <div className="command-card">
                <h4>Development</h4>
                <code>docker-compose --profile dev up</code>
              </div>
              <div className="command-card">
                <h4>Test</h4>
                <code>docker-compose --profile test up</code>
              </div>
              <div className="command-card">
                <h4>Production</h4>
                <code>docker-compose --profile prod up</code>
              </div>
            </div>
          </div>

          {/* Key Differences */}
          <div className="differences-section">
            <h2>Key Differences</h2>
            <div className="diff-table">
              <table>
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th style={{ color: '#10b981' }}>Development</th>
                    <th style={{ color: '#3b82f6' }}>Test</th>
                    <th style={{ color: '#ef4444' }}>Production</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Hot Reload</strong></td>
                    <td style={{ color: '#10b981' }}>✓</td>
                    <td style={{ color: '#3b82f6' }}>✓</td>
                    <td style={{ color: '#999' }}>✗</td>
                  </tr>
                  <tr>
                    <td><strong>Source Maps</strong></td>
                    <td style={{ color: '#10b981' }}>✓</td>
                    <td style={{ color: '#3b82f6' }}>✓</td>
                    <td style={{ color: '#999' }}>✗</td>
                  </tr>
                  <tr>
                    <td><strong>Debugging</strong></td>
                    <td style={{ color: '#10b981' }}>✓ Full</td>
                    <td style={{ color: '#3b82f6' }}>✓ Full</td>
                    <td style={{ color: '#999' }}>✗ Off</td>
                  </tr>
                  <tr>
                    <td><strong>Minification</strong></td>
                    <td style={{ color: '#999' }}>✗</td>
                    <td style={{ color: '#999' }}>✗</td>
                    <td style={{ color: '#ef4444' }}>✓</td>
                  </tr>
                  <tr>
                    <td><strong>Compression</strong></td>
                    <td style={{ color: '#999' }}>✗</td>
                    <td style={{ color: '#999' }}>✗</td>
                    <td style={{ color: '#ef4444' }}>✓ Gzip</td>
                  </tr>
                  <tr>
                    <td><strong>Nginx</strong></td>
                    <td style={{ color: '#999' }}>✗</td>
                    <td style={{ color: '#999' }}>✗</td>
                    <td style={{ color: '#ef4444' }}>✓</td>
                  </tr>
                  <tr>
                    <td><strong>Build Size</strong></td>
                    <td style={{ color: '#10b981' }}>Large</td>
                    <td style={{ color: '#3b82f6' }}>Large</td>
                    <td style={{ color: '#ef4444' }}>Small</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Usage Guide */}
          <div className="usage-section">
            <h2>When to Use Each</h2>
            <div className="usage-cards">
              <div className="usage-card">
                <h4>🚀 Development</h4>
                <p>Use when actively coding. Hot reload means your changes appear instantly without refreshing.</p>
                <code>npm run dev</code>
              </div>
              <div className="usage-card">
                <h4>🧪 Test</h4>
                <p>Use for QA testing or testing on a different port without affecting development.</p>
                <code>npm run test</code>
              </div>
              <div className="usage-card">
                <h4>⚙️ Production</h4>
                <p>Use for final deployment. Code is minified, optimized, and served by Nginx.</p>
                <code>npm run start:prod</code>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Environment Variables Info */}
      <div className="env-vars-section">
        <h3>Available Global Variables</h3>
        <div className="vars-grid">
          <div className="var-item">
            <code>__ENV__</code>
            <span>{__ENV__}</span>
          </div>
          <div className="var-item">
            <code>__API_URL__</code>
            <span>{__API_URL__}</span>
          </div>
          <div className="var-item">
            <code>__DEBUG__</code>
            <span>{__DEBUG__ ? 'true' : 'false'}</span>
          </div>
        </div>
      </div>

      {/* Vite Config Explanation */}
      <div className="config-explanation-section">
        <h2>How Environment Loading Works</h2>
        <p>The environment variables are loaded using Vite's <code>loadEnv()</code> function in <code>vite.config.js</code></p>
        
        <div className="code-block">
          <h4>vite.config.js Configuration</h4>
          <pre><code>{`export default defineConfig(({ mode }) => {
  // Load environment variables for the current mode
  const env = loadEnv(mode, process.cwd(), '')
  
  return {
    // ... other config
    define: {
      __ENV__: JSON.stringify(env.VITE_APP_ENV),
      __API_URL__: JSON.stringify(env.VITE_API_URL),
      __DEBUG__: env.VITE_DEBUG === 'true'
    }
  }
})`}</code></pre>
        </div>

        <div className="explanation-cards">
          <div className="exp-card">
            <h4>const env = loadEnv(mode, process.cwd(), '')</h4>
            <div className="exp-content">
              <p><strong>What it does:</strong> Loads environment variables from the appropriate .env file</p>
              <p><strong>Parameters:</strong></p>
              <ul>
                <li><code>mode</code> - The current environment ('dev', 'test', 'prod')</li>
                <li><code>process.cwd()</code> - Current working directory (project root)</li>
                <li><code>''</code> - Prefix for variables to load (empty = load all)</li>
              </ul>
              <p><strong>Current mode:</strong> <strong style={{ color: currentConfig.color }}>{currentEnv}</strong></p>
              <p><strong>Loaded from:</strong> <code>.env.{currentEnv}</code></p>
            </div>
          </div>

          <div className="exp-card">
            <h4>define Configuration</h4>
            <div className="exp-content">
              <p><strong>What it does:</strong> Transforms variables into global constants available throughout the app</p>
              <p><strong>How it works:</strong> During build, replaces all instances of <code>__ENV__</code>, <code>__API_URL__</code>, and <code>__DEBUG__</code> with their actual values</p>
              <p><strong>Example transformation:</strong></p>
              <pre><code>{`// In your code:
console.log(__ENV__)

// Gets transformed to:
console.log("development")
// (at build time, not runtime)`}</code></pre>
            </div>
          </div>

          <div className="exp-card">
            <h4>File Loading Precedence</h4>
            <div className="exp-content">
              <p>Vite loads environment files in this order (first match wins):</p>
              <ol>
                <li><code>.env.{currentEnv}.local</code> - Not committed to git (secrets)</li>
                <li><code>.env.{currentEnv}</code> - Environment-specific file (our use case)</li>
                <li><code>.env.local</code> - Not committed to git (overrides .env)</li>
                <li><code>.env</code> - Default variables</li>
              </ol>
              <p><strong>For {currentEnv} mode:</strong> Loads from <code>.env.{currentEnv}</code></p>
            </div>
          </div>

          <div className="exp-card">
            <h4>Variable Access Methods</h4>
            <div className="exp-content">
              <p><strong>Method 1: Global Constants (Recommended)</strong></p>
              <pre><code>{`__ENV__
__API_URL__
__DEBUG__`}</code></pre>
              <p><strong>Method 2: Vite Import Meta</strong></p>
              <pre><code>{`import.meta.env.VITE_APP_ENV
import.meta.env.VITE_API_URL
import.meta.env.VITE_DEBUG`}</code></pre>
              <p><strong>Current Values:</strong></p>
              <pre><code>{`__ENV__ = "${__ENV__}"
__API_URL__ = "${__API_URL__}"
__DEBUG__ = ${__DEBUG__}`}</code></pre>
            </div>
          </div>
        </div>

        <div className="env-files-section">
          <h3>Environment Files Structure</h3>
          <div className="file-cards">
            <div className="file-card">
              <h4>.env.dev</h4>
              <pre><code>{`VITE_APP_ENV=development
VITE_API_URL=http://localhost:3000
VITE_DEBUG=true
VITE_LOG_LEVEL=debug`}</code></pre>
              <p><small>Loaded when: npm run dev</small></p>
            </div>
            <div className="file-card">
              <h4>.env.test</h4>
              <pre><code>{`VITE_APP_ENV=test
VITE_API_URL=http://localhost:3001
VITE_DEBUG=true
VITE_LOG_LEVEL=info`}</code></pre>
              <p><small>Loaded when: npm run test</small></p>
            </div>
            <div className="file-card">
              <h4>.env.prod</h4>
              <pre><code>{`VITE_APP_ENV=production
VITE_API_URL=https://api.example.com
VITE_DEBUG=false
VITE_LOG_LEVEL=error`}</code></pre>
              <p><small>Loaded when: npm run build:prod</small></p>
            </div>
          </div>
        </div>

        <div className="flow-diagram">
          <h3>Environment Loading Flow</h3>
          <pre><code>{`1. You run:          npm run dev
                    ↓
2. Vite detects:     mode = "dev"
                    ↓
3. loadEnv loads:    .env.dev file
                    ↓
4. Variables are:    VITE_APP_ENV=development
                    VITE_API_URL=http://localhost:3000
                    VITE_DEBUG=true
                    ↓
5. define() creates: __ENV__ = "development"
                    __API_URL__ = "http://localhost:3000"
                    __DEBUG__ = true
                    ↓
6. In your code:     console.log(__ENV__)
                    ↓
7. Browser sees:     console.log("development")`}</code></pre>
        </div>
      </div>
    </div>
  );
}
