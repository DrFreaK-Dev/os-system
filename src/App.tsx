import './App.css'

const runtime = window.desktop ?? {
  platform: 'unavailable',
  versions: {
    electron: 'unavailable',
    chrome: 'unavailable',
    node: 'unavailable',
  },
}

function App() {
  return (
    <main className="app-shell">
      <section className="hero" aria-labelledby="page-title">
        <span className="eyebrow">Desktop application starter</span>
        <h1 id="page-title">Electron, React, and TypeScript—ready to build.</h1>
        <p>
          A secure, cross-platform foundation for Windows, macOS, and Linux.
        </p>
      </section>

      <section className="status-card" aria-label="Runtime status">
        <div className="status-header">
          <span className="status-dot" aria-hidden="true" />
          <span>Application running</span>
        </div>
        <dl className="runtime-details">
          <div><dt>Platform</dt><dd>{runtime.platform}</dd></div>
          <div><dt>Electron</dt><dd>{runtime.versions.electron}</dd></div>
          <div><dt>Chrome</dt><dd>{runtime.versions.chrome}</dd></div>
        </dl>
      </section>

      <section className="next-steps" aria-labelledby="next-steps-title">
        <h2 id="next-steps-title">Project structure</h2>
        <div className="step-grid">
          <article><h3>Renderer</h3><p>Build your interface in <code>src/</code> using React.</p></article>
          <article><h3>Main process</h3><p>Add native desktop behavior in <code>src-electron/main.ts</code>.</p></article>
          <article><h3>Safe bridge</h3><p>Expose deliberate APIs through <code>src-electron/preload.ts</code>.</p></article>
        </div>
      </section>
    </main>
  )
}

export default App
