import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { RESOURCES } from '../landing/data/resources.js';

const ALLOWED = new Set(
  RESOURCES.map((r) => (r.file || '').split('/').pop()).filter(Boolean)
);

const API_BASE = import.meta.env.PROD
  ? 'https://api.mypreprx.com/api'
  : 'http://localhost:4001/api';

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/**
 * Public page used by email "Download PDF" links.
 * URL stays on the website (never shows the API). Forces a file save
 * via the HTML download attribute / blob — does not open the PDF in a tab.
 */
export default function ResourceDownload() {
  const { filename: raw } = useParams();
  const filename = decodeURIComponent(raw || '');
  const [status, setStatus] = useState('downloading'); // downloading | done | error
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function run() {
      if (!ALLOWED.has(filename)) {
        setStatus('error');
        setError('File not found.');
        return;
      }

      try {
        // Prefer same-origin public PDF when available.
        let res = await fetch(`/resources/${encodeURIComponent(filename)}`);
        let type = (res.headers.get('content-type') || '').toLowerCase();
        let blob = res.ok ? await res.blob() : null;

        // If the SPA HTML was returned instead of a PDF, pull from the download API.
        if (!blob || type.includes('text/html') || blob.type.includes('text/html')) {
          res = await fetch(`${API_BASE}/files/resources/${encodeURIComponent(filename)}`);
          if (!res.ok) throw new Error('Download failed.');
          blob = await res.blob();
        }

        if (cancelled) return;
        triggerBlobDownload(blob, filename);
        setStatus('done');
      } catch (err) {
        if (cancelled) return;
        setStatus('error');
        setError(err.message || 'Download failed.');
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [filename]);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Arial, Helvetica, sans-serif',
        background: '#F3F7F8',
        color: '#071A50',
        padding: 24,
        textAlign: 'center',
      }}
    >
      <div>
        {status === 'downloading' && <p style={{ fontSize: 18, fontWeight: 700 }}>Downloading your cheat sheet…</p>}
        {status === 'done' && (
          <>
            <p style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Download started</p>
            <p style={{ color: '#56617E', fontSize: 14 }}>You can close this tab.</p>
          </>
        )}
        {status === 'error' && (
          <>
            <p style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Could not download</p>
            <p style={{ color: '#D5007F', fontSize: 14 }}>{error}</p>
          </>
        )}
      </div>
    </div>
  );
}
