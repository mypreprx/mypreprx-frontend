import { useEffect, useMemo, useState } from 'react';
import api from '../../../config/axiosInstance';
import toast from 'react-hot-toast';
import styles from './AdminResourceLeads.module.css';

function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return (
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
    ' · ' +
    d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  );
}

const AdminResourceLeads = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [resourceFilter, setResourceFilter] = useState('all');
  const [optFilter, setOptFilter] = useState('all');
  const [notice, setNotice] = useState('');

  async function load() {
    setLoading(true);
    try {
      const res = await api.get('/admin/resource-requests');
      setData(res.data);
      setNotice('');
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.message || 'Could not load leads.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const titles = useMemo(
    () => Object.fromEntries((data?.resources || []).map((r) => [r.id, r.title])),
    [data]
  );

  const rows = useMemo(() => {
    if (!data) return [];
    const q = search.trim().toLowerCase();
    return data.requests.filter(
      (r) =>
        (!q || r.email.includes(q) || (r.name || '').toLowerCase().includes(q)) &&
        (resourceFilter === 'all' || (r.resourceIds || []).includes(resourceFilter)) &&
        (optFilter === 'all' || (optFilter === 'yes' ? r.marketingOptIn : !r.marketingOptIn))
    );
  }, [data, search, resourceFilter, optFilter]);

  const stats = useMemo(() => {
    if (!data) return null;
    const all = data.requests;
    const emails = new Set(all.map((r) => r.email));
    const opted = new Set(all.filter((r) => r.marketingOptIn).map((r) => r.email));
    const counts = {};
    all.forEach((r) => (r.resourceIds || []).forEach((id) => {
      counts[id] = (counts[id] || 0) + 1;
    }));
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    const weekAgo = Date.now() - 7 * 864e5;
    return {
      total: all.length,
      unique: emails.size,
      opted: opted.size,
      optedPct: emails.size ? Math.round((opted.size / emails.size) * 100) : 0,
      week: all.filter((r) => new Date(r.createdAt).getTime() > weekAgo).length,
      top: top ? `${titles[top[0]] || top[0]} (${top[1]})` : '—',
      counts,
    };
  }, [data, titles]);

  async function download(optedInOnly) {
    try {
      const res = await api.get('/admin/resource-requests.csv', {
        params: optedInOnly ? { optedIn: 'true' } : undefined,
        responseType: 'blob',
      });
      const blob = new Blob([res.data], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = optedInOnly ? 'preprx-leads-opted-in.csv' : 'preprx-leads-all.csv';
      a.click();
      URL.revokeObjectURL(a.href);
    } catch {
      toast.error('Export failed.');
    }
  }

  async function resend(id) {
    setNotice('');
    try {
      await api.post(`/admin/resource-requests/${id}/resend`);
      setNotice('Email sent again.');
      await load();
    } catch {
      setNotice('Resend failed. Check the email settings.');
      toast.error('Resend failed.');
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.titleRow}>
        <div>
          <h1 className={styles.title}>Free resource leads</h1>
          <p className={styles.subtitle}>
            Everyone who requested a cheat sheet. Only contact people with marketing opt-in for promotions.
          </p>
        </div>
        <div className={styles.exportRow}>
          <button type="button" className={styles.btnSoft} onClick={() => download(false)}>
            Export all (CSV)
          </button>
          <button type="button" className={styles.btnTeal} onClick={() => download(true)}>
            Export opted-in (CSV)
          </button>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span>Total requests</span>
          <b>{stats?.total ?? '—'}</b>
          <small>{stats ? `${stats.week} in the last 7 days` : 'Loading…'}</small>
        </div>
        <div className={styles.stat}>
          <span>Unique emails</span>
          <b>{stats?.unique ?? '—'}</b>
          <small>People in your list</small>
        </div>
        <div className={styles.stat}>
          <span>Opted in to marketing</span>
          <b className={styles.statTeal}>{stats?.opted ?? '—'}</b>
          <small>{stats ? `${stats.optedPct}% of unique emails` : '—'}</small>
        </div>
        <div className={styles.stat}>
          <span>Most requested</span>
          <b className={styles.statSmall}>{stats?.top ?? '—'}</b>
          <small>Across all requests</small>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.filters}>
          <input
            className={styles.search}
            type="search"
            placeholder="Search email or name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={resourceFilter} onChange={(e) => setResourceFilter(e.target.value)}>
            <option value="all">All resources</option>
            {(data?.resources || []).map((r) => (
              <option key={r.id} value={r.id}>
                {r.title} ({stats?.counts?.[r.id] || 0})
              </option>
            ))}
          </select>
          <select value={optFilter} onChange={(e) => setOptFilter(e.target.value)}>
            <option value="all">Any marketing status</option>
            <option value="yes">Opted in</option>
            <option value="no">Not opted in</option>
          </select>
          <button type="button" className={styles.btnSoft} onClick={() => load()} disabled={loading}>
            {loading ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        {notice && <p className={styles.notice}>{notice}</p>}

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Email</th>
                <th>Name</th>
                <th>Resources</th>
                <th>Marketing</th>
                <th>Email status</th>
                <th>Requested</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {!data && (
                <tr>
                  <td colSpan={7} className={styles.empty}>
                    Loading leads…
                  </td>
                </tr>
              )}
              {data && rows.length === 0 && (
                <tr>
                  <td colSpan={7} className={styles.empty}>
                    No leads match these filters yet.
                  </td>
                </tr>
              )}
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className={styles.email}>{r.email}</td>
                  <td>{r.name || <span className={styles.muted}>—</span>}</td>
                  <td>
                    <div className={styles.chips}>
                      {(r.resourceIds || []).length === Object.keys(titles).length ? (
                        <span className={styles.chipAll}>All 6</span>
                      ) : (
                        (r.resourceIds || []).map((id) => (
                          <span key={id}>{titles[id] || id}</span>
                        ))
                      )}
                    </div>
                  </td>
                  <td>
                    {r.marketingOptIn ? (
                      <span className={`${styles.pill} ${styles.yes}`}>Opted in</span>
                    ) : (
                      <span className={`${styles.pill} ${styles.no}`}>No</span>
                    )}
                  </td>
                  <td>
                    <span
                      className={`${styles.pill} ${
                        r.emailStatus === 'sent'
                          ? styles.statusSent
                          : r.emailStatus === 'failed'
                            ? styles.statusFailed
                            : styles.statusPending
                      }`}
                    >
                      {r.emailStatus === 'sent'
                        ? 'Sent'
                        : r.emailStatus === 'failed'
                          ? 'Failed'
                          : 'Pending'}
                    </span>
                  </td>
                  <td className={`${styles.muted} ${styles.nowrap}`}>{formatDate(r.createdAt)}</td>
                  <td>
                    {r.emailStatus !== 'sent' && (
                      <button type="button" className={styles.resend} onClick={() => resend(r.id)}>
                        Resend
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.count}>
          Showing {rows.length} of {data?.requests?.length || 0} requests
        </p>
      </div>
    </div>
  );
};

export default AdminResourceLeads;
