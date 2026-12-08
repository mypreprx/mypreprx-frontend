import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Sidebar } from '../../components/common/sidebar/Sidebar';
import { Topbar } from '../../components/common/topbar/Topbar';
import api from '../../config/axiosInstance';
import useAuthStore from '../../store/authStore';
import { resolveRecommendedLibraryIdsFromWeakAreas } from '../progress/remediation/remediationResources';
import {
  LIBRARY_FILTERS,
  LIBRARY_RESOURCES,
  RECOMMENDED_FILTER,
} from './libraryResources';

import './ResourcesRx.css';

export const ResourcesRx = () => {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState(RECOMMENDED_FILTER);
  const [query, setQuery] = useState('');
  const [recommendedIds, setRecommendedIds] = useState([]);
  const [weakAreasLoading, setWeakAreasLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadWeakAreas() {
      const userId = user?._id || user?.id;
      if (!userId) {
        if (!cancelled) {
          setRecommendedIds([]);
          setWeakAreasLoading(false);
        }
        return;
      }

      try {
        setWeakAreasLoading(true);
        const response = await api.get(`/user/Analytics/${userId}`);
        if (cancelled) return;
        const weakAreas = (response.data?.data?.weakAreas || []).filter(
          (area) => typeof area.mastery === 'number' && area.mastery < 60
        );
        setRecommendedIds(resolveRecommendedLibraryIdsFromWeakAreas(weakAreas));
      } catch {
        if (!cancelled) setRecommendedIds([]);
      } finally {
        if (!cancelled) setWeakAreasLoading(false);
      }
    }

    loadWeakAreas();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const recommendedResources = useMemo(
    () => LIBRARY_RESOURCES.filter((resource) => recommendedIds.includes(resource.id)),
    [recommendedIds]
  );

  const filterCounts = useMemo(
    () => ({
      [RECOMMENDED_FILTER]: recommendedResources.length,
      All: LIBRARY_RESOURCES.length,
      'Cheat Sheets': LIBRARY_RESOURCES.filter((r) => r.filter === 'Cheat Sheets').length,
      'Study planner': LIBRARY_RESOURCES.filter((r) => r.filter === 'Study planner').length,
      'Care Maps': LIBRARY_RESOURCES.filter((r) => r.filter === 'Care Maps').length,
    }),
    [recommendedResources.length]
  );

  const filteredResources = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return LIBRARY_RESOURCES.filter((resource) => {
      let matchesFilter = true;
      if (activeFilter === RECOMMENDED_FILTER) {
        matchesFilter = recommendedIds.includes(resource.id);
      } else if (activeFilter !== 'All') {
        matchesFilter = resource.filter === activeFilter;
      }
      if (!matchesFilter) return false;
      if (!needle) return true;
      const haystack = [
        resource.title,
        resource.description,
        resource.categoryLabel,
        resource.typeLabel,
        resource.filter,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [activeFilter, query, recommendedIds]);

  function openResource(resource) {
    navigate('/resources-rx/document', {
      state: {
        pdfPath: resource.file,
        pdfName: resource.fileName,
        title: resource.title,
        subtitle: resource.description,
        returnTo: '/resources-rx',
        returnLabel: 'Back to Resources Rx',
      },
    });
  }

  return (
    <div className="rrx-container">
      <Sidebar sidebarOpen={sidebarOpen} />

      <div className="rrx-main-area">
        <Topbar
          pageTitle="Resources Rx"
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <div className="rrx-content-scroll">
          <div className="rrx-page">
            <div className="rrx-library-header">
              <div className="rrx-library-copy">
                <h1>Resources Rx</h1>
                <p>Prescriptions for Growth: High-yield tools to accelerate your learning.</p>
              </div>

              <div className="rrx-library-tools">
                <label className="rrx-search">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                    <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search topics, e.g. potassium"
                  />
                </label>
              </div>
            </div>

            <div className="rrx-filter-group" role="tablist" aria-label="Resource filters">
              {LIBRARY_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`rrx-filter-btn${activeFilter === filter ? ' active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  <span>{filter}</span>
                  <span className="rrx-filter-count">{filterCounts[filter] ?? 0}</span>
                </button>
              ))}
            </div>

          {activeFilter === RECOMMENDED_FILTER && weakAreasLoading ? (
            <div className="rrx-empty">
              <h3>Finding your weak areas…</h3>
              <p>Pulling personalized cheat sheets from your treatment plan.</p>
            </div>
          ) : filteredResources.length === 0 ? (
            <div className="rrx-empty">
              {activeFilter === RECOMMENDED_FILTER ? (
                <>
                  <h3>No recommendations yet</h3>
                  <p>
                    Practice a few quizzes so we can detect weak areas, then we&apos;ll recommend
                    matching cheat sheets here.
                  </p>
                </>
              ) : (
                <>
                  <h3>No resources match</h3>
                  <p>Try another filter or clear your search.</p>
                </>
              )}
            </div>
          ) : (
            <div className="rrx-grid">
              {filteredResources.map((resource) => {
                const isRecommended = recommendedIds.includes(resource.id);
                return (
                  <article
                    key={resource.id}
                    className={`rrx-card${isRecommended && activeFilter === RECOMMENDED_FILTER ? ' rrx-card-recommended' : ''}`}
                  >
                    {isRecommended && (
                      <span className="rrx-card-badge">Recommended for you</span>
                    )}

                    <div className={`rrx-card-cover tone-${resource.coverTone}`}>
                      {resource.cover ? (
                        <img src={resource.cover} alt="" loading="lazy" />
                      ) : (
                        <object
                          className="rrx-card-pdf-thumb"
                          data={`${resource.file}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                          type="application/pdf"
                          aria-label={`${resource.title} preview`}
                        >
                          <div className="rrx-card-cover-fallback">
                            <span>{resource.typeLabel}</span>
                            <strong>{resource.title}</strong>
                          </div>
                        </object>
                      )}
                    </div>

                    <div className="rrx-card-body">
                      <div className="rrx-card-tags">
                        <span className={`rrx-tag rrx-tag-${resource.typeTone}`}>{resource.typeLabel}</span>
                        <span className="rrx-tag rrx-tag-muted">{resource.categoryLabel}</span>
                      </div>

                      <h3>{resource.title}</h3>
                      <p>{resource.description}</p>

                      <div className="rrx-card-link">
                        <span className="rrx-card-link-icon" aria-hidden="true">PDF</span>
                        <span>
                          {resource.pages} page{resource.pages === 1 ? '' : 's'}
                        </span>
                      </div>

                      <div className="rrx-card-actions">
                        <button
                          type="button"
                          className="rrx-btn rrx-btn-open"
                          onClick={() => openResource(resource)}
                        >
                          Open
                        </button>
                        <a
                          className="rrx-btn rrx-btn-download"
                          href={resource.file}
                          download={resource.fileName}
                        >
                          Download
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
};
