import { useState } from 'react';
import { RESOURCES, ALL_RESOURCES_ID } from '../data/resources.js';
import ResourcePopup from './ResourcePopup.jsx';

export default function FreeResources() {
  const [requested, setRequested] = useState(null); // resource id or 'all'

  return (
    <section id="resources" className="resources-section">
      <div className="wrap">
        <div className="resources-head">
          <div>
            <span className="kicker teal">Free NCLEX resources</span>
            <h2 className="h2">Free cheat sheets, <span className="script script-gold">made by a nurse</span></h2>
            <p className="section-sub left">
              Quick-review PDFs for the topics students ask about most. Enter your email and we'll send them straight to your inbox.
            </p>
          </div>
          <button className="btn btn-hot" onClick={() => setRequested(ALL_RESOURCES_ID)}>
            <DownloadIcon /> Get all 6 free
          </button>
        </div>

        <div className="resource-grid">
          {RESOURCES.map((r) => (
            <article className="resource" key={r.id}>
              <button className="resource-cover" onClick={() => setRequested(r.id)} aria-label={`Download ${r.title} cheat sheet`}>
                <img src={r.cover} alt="" loading="lazy" />
                <span className={'resource-tag ' + r.color}>{r.category}</span>
                <span className="resource-free">FREE PDF</span>
              </button>
              <div className="resource-body">
                <h3>{r.title}</h3>
                <p>{r.description}</p>
                <div className="resource-foot">
                  <span className="resource-meta">{r.pages} {r.pages > 1 ? 'pages' : 'page'} · PDF</span>
                  <button className="btn btn-teal btn-sm" onClick={() => setRequested(r.id)}>
                    <DownloadIcon /> Download
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {requested && <ResourcePopup resourceId={requested} onClose={() => setRequested(null)} />}
    </section>
  );
}

export function DownloadIcon() {
  return (
    <svg className="dl-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}
