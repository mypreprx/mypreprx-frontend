import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { Sidebar } from '../../../components/common/sidebar/Sidebar';
import { Topbar } from '../../../components/common/topbar/Topbar';
import api from '../../../config/axiosInstance';
import useAuthStore from '../../../store/authStore';
import {
  resolveRemediationResources,
  resolveNgnTopic,
  storageKey,
} from './remediationResources';
import styles from './RemediationPlan.module.css';

function loadProgress(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveProgress(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota / private mode */
  }
}

function MasteryRing({ value }) {
  const pct = Math.min(Math.max(Number(value) || 0, 0), 100);
  return (
    <div className={styles.masteryWrap} aria-label={`${pct}% topic mastery`}>
      <svg className={styles.masterySvg} viewBox="0 0 120 120" role="img">
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="#F1F5F9"
          strokeWidth="12"
        />
        {pct > 0 && (
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="#EC4899"
            strokeWidth="12"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray={`${pct} ${100 - pct}`}
            transform="rotate(-90 60 60)"
          />
        )}
      </svg>
      <div className={styles.masteryCenter}>
        <span className={styles.masteryValue}>{pct}%</span>
        <span className={styles.masteryLabel}>Topic mastery</span>
      </div>
    </div>
  );
}

const CHART_BAR_MAX_PX = 118;

function SessionAccuracyChart({ topicTitle, sessions, loading }) {
  const shortTitle = (topicTitle || 'Topic').split(' ')[0];

  if (loading) {
    return (
      <div className={styles.card}>
        <h3 className={styles.sideCardTitle}>{shortTitle} accuracy</h3>
        <p className={styles.chartSub}>Last 5 sessions</p>
        <p className={styles.chartEmpty}>Loading session history…</p>
      </div>
    );
  }

  if (!sessions.length) {
    return (
      <div className={styles.card}>
        <h3 className={styles.sideCardTitle}>{shortTitle} accuracy</h3>
        <p className={styles.chartSub}>Last 5 sessions</p>
        <p className={styles.chartEmpty}>
          Complete a practice quiz on this topic to see your accuracy trend here.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <h3 className={styles.sideCardTitle}>{shortTitle} accuracy</h3>
      <p className={styles.chartSub}>Last 5 sessions</p>
      <div className={styles.chartFrame} role="img" aria-label={`${shortTitle} accuracy over last sessions`}>
        <div className={styles.chartYAxis} aria-hidden="true">
          <span>100</span>
          <span>50</span>
          <span>0</span>
        </div>
        <div className={styles.chartPlot}>
          <div className={styles.chartBars}>
            {sessions.map((session, index) => {
              const pct = Math.min(Math.max(Math.round(Number(session.percentage) || 0), 0), 100);
              const isLatest = index === sessions.length - 1;
              const barPx = Math.max(Math.round((pct / 100) * CHART_BAR_MAX_PX), 8);
              return (
                <div key={`${session.label}-${index}`} className={styles.chartCol}>
                  <span className={styles.chartValue}>{pct}%</span>
                  <div
                    className={`${styles.chartBar}${isLatest ? ` ${styles.chartBarLatest}` : ''}`}
                    style={{ height: `${barPx}px` }}
                  />
                </div>
              );
            })}
          </div>
          <div className={styles.chartLabels}>
            {sessions.map((session, index) => (
              <span key={`label-${session.label}-${index}`} className={styles.chartLabel}>
                {session.label || `S${index + 1}`}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RemediationPlan() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAuthStore((s) => s.user);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [startingQuiz, setStartingQuiz] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [sessionsLoading, setSessionsLoading] = useState(false);

  const topicId = location.state?.topicId;
  const topicTitle = location.state?.topicTitle || 'Weak topic';
  const mastery = typeof location.state?.mastery === 'number' ? location.state.mastery : null;

  const key = storageKey(user?._id || user?.id, topicId);
  const [doneMap, setDoneMap] = useState(() => loadProgress(key));

  useEffect(() => {
    setDoneMap(loadProgress(key));
  }, [key]);

  useEffect(() => {
    if (!topicId) {
      setSessions([]);
      return undefined;
    }

    let cancelled = false;
    (async () => {
      try {
        setSessionsLoading(true);
        const res = await api.get(`/user/topic-session-accuracy/${topicId}`);
        if (cancelled) return;
        const data = Array.isArray(res.data?.data) ? res.data.data : [];
        setSessions(data);
      } catch {
        if (!cancelled) setSessions([]);
      } finally {
        if (!cancelled) setSessionsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [topicId]);

  const { cheat, secondary } = useMemo(
    () => resolveRemediationResources(topicTitle),
    [topicTitle]
  );
  const ngnTopic = useMemo(() => resolveNgnTopic(topicTitle), [topicTitle]);

  const steps = useMemo(() => {
    const list = [
      {
        id: 'cheat',
        title: `Review the ${cheat.title}.`,
        meta: cheat.meta,
        resource: cheat,
      },
    ];
    if (secondary) {
      list.push({
        id: 'guide',
        title: `Review the ${secondary.title}.`,
        meta: secondary.meta,
        resource: secondary,
      });
    }
    list.push(
      {
        id: 'questions',
        title: 'Complete 10 targeted practice questions.',
        meta: `QUESTION BANK · ${topicTitle} · 10 Qs`,
      },
      {
        id: 'ngn',
        title: 'Complete an NGN clinical judgment case.',
        meta: `NGN CASE · ${ngnTopic} · unfolding case study`,
      }
    );
    return list;
  }, [cheat, secondary, topicTitle, ngnTopic]);

  const completedCount = steps.filter((s) => doneMap[s.id]).length;
  const progressPct = steps.length ? Math.round((completedCount / steps.length) * 100) : 0;
  const currentIndex = steps.findIndex((s) => !doneMap[s.id]);
  const masteryValue = mastery ?? 0;

  function markDone(stepId) {
    setDoneMap((prev) => {
      const next = { ...prev, [stepId]: true };
      saveProgress(key, next);
      return next;
    });
  }

  function openResource(step) {
    if (!step.resource) return;
    const returnTo = `/progress/remediation-plan`;
    markDone(step.id);
    navigate('/resources-rx/document', {
      state: {
        pdfPath: step.resource.file,
        pdfName: step.resource.fileName,
        title: step.resource.title,
        subtitle: step.resource.description,
        returnTo,
        returnState: { topicId, topicTitle, mastery },
      },
    });
  }

  async function loadQuestionsFallback() {
    if (!topicId) return null;
    const res = await api.get(`/user/getAllQuestionsByTopic/${topicId}`);
    const all = res.data?.questions || [];
    if (!all.length) return null;
    const shuffled = [...all];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 10);
  }

  async function startTargetedQuiz() {
    if (!topicTitle || topicTitle === 'Unknown Topic') {
      toast.error('This weak area is missing a topic name.');
      return;
    }
    try {
      setStartingQuiz(true);
      let questions = null;

      try {
        const response = await api.post('/user/CreateCustomQuiz', {
          titles: [topicTitle],
          difficulty: 'Moderate',
          nofQuest: 10,
          questionType: 'All',
          isCustomQuiz: true,
        });
        if (response.data.success && response.data.questions?.length > 0) {
          questions = response.data.questions;
        }
      } catch {
        // Topics without subtopics (or empty banks) fall through to topic-level fetch.
      }

      if (!questions?.length) {
        questions = await loadQuestionsFallback();
      }

      if (!questions?.length) {
        toast.error('No bank questions found for this topic yet.');
        return;
      }

      markDone('questions');
      navigate('/study-zone/quiz', {
        state: {
          questions,
          topics: [topicTitle],
          difficulty: 2,
          timeMode: false,
          time: 0,
          questionCount: questions.length,
          remediationReturn: { topicId, topicTitle, mastery },
        },
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not load targeted questions.');
    } finally {
      setStartingQuiz(false);
    }
  }

  function startNgnCase() {
    markDone('ngn');
    navigate(`/study-zone/behavioral-health/drill?topic=${encodeURIComponent(ngnTopic)}`);
  }

  function stepStatus(index, stepId) {
    if (doneMap[stepId]) return 'done';
    if (currentIndex === index) return 'current';
    if (currentIndex >= 0 && index > currentIndex) return 'locked';
    return 'current';
  }

  if (!topicId && !location.state?.topicTitle) {
    return (
      <div className={styles.layout}>
        <Sidebar sidebarOpen={sidebarOpen} />
        <main className={styles.main}>
          <Topbar pageTitle="My Study Plan" sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          <div className={styles.container}>
            <div className={`${styles.card} ${styles.empty}`}>
              <h2>No weak area selected</h2>
              <p>Open a weak area from your treatment plan to see this study plan.</p>
              <button type="button" className={`${styles.btn} ${styles.btnOpen}`} onClick={() => navigate('/progress/view-treatment-plan')}>
                Back to treatment plan
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      <Sidebar sidebarOpen={sidebarOpen} />
      <main className={styles.main}>
        <Topbar pageTitle="My Study Plan" sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <div className={styles.container}>
          <button type="button" className={styles.backLink} onClick={() => navigate('/progress/view-treatment-plan')}>
            ← Back to treatment plan
          </button>

          <div className={styles.card}>
            <div className={styles.hero}>
              <div className={styles.heroMain}>
                <div className={styles.badges}>
                  <span className={styles.badgeWeak}>
                    <span className={styles.badgeIcon} aria-hidden="true">!</span>
                    Weak area detected
                  </span>
                </div>
                <h1 className={styles.heroTitle}>{topicTitle}</h1>
                <p className={styles.heroSub}>
                  Your mastery on this topic is {masteryValue}%. We built you a {steps.length}-step plan with a
                  related PrepRX cheat sheet, study-library review, 10 targeted bank questions, and an NGN case.
                </p>
              </div>
              <MasteryRing value={masteryValue} />
            </div>
          </div>

          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.planHeader}>
                <h2>Your remediation plan</h2>
                <span className={styles.planCount}>
                  {completedCount} of {steps.length} complete
                </span>
              </div>
              <div className={styles.progressTrack}>
                <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
              </div>

              <div className={styles.steps}>
                {steps.map((step, index) => {
                  const status = stepStatus(index, step.id);
                  const className = [
                    styles.step,
                    status === 'done' ? styles.stepDone : '',
                    status === 'current' ? styles.stepCurrent : '',
                    status === 'locked' ? styles.stepLocked : '',
                  ]
                    .filter(Boolean)
                    .join(' ');

                  return (
                    <div key={step.id} className={className}>
                      <div className={styles.stepIndex}>
                        {status === 'done' ? '✓' : index + 1}
                      </div>
                      <div className={styles.stepBody}>
                        <p className={styles.stepTitle}>{step.title}</p>
                        <p className={styles.stepMeta}>{step.meta}</p>
                      </div>
                      {status === 'done' ? (
                        <button type="button" className={`${styles.btn} ${styles.btnDone}`} disabled>
                          Done
                        </button>
                      ) : status === 'locked' ? (
                        <button type="button" className={`${styles.btn} ${styles.btnLocked}`} disabled>
                          Locked
                        </button>
                      ) : step.id === 'questions' ? (
                        <button
                          type="button"
                          className={`${styles.btn} ${styles.btnOpen}`}
                          onClick={startTargetedQuiz}
                          disabled={startingQuiz}
                        >
                          {startingQuiz ? 'Loading…' : 'Open'}
                        </button>
                      ) : step.id === 'ngn' ? (
                        <button type="button" className={`${styles.btn} ${styles.btnOpen}`} onClick={startNgnCase}>
                          Open
                        </button>
                      ) : (
                        <button
                          type="button"
                          className={`${styles.btn} ${styles.btnOpen}`}
                          onClick={() => openResource(step)}
                        >
                          Open
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={styles.sideStack}>
              <div className={styles.card}>
                <h3 className={styles.sideCardTitle}>Why this was recommended</h3>
                <ul className={styles.whyList}>
                  <li>
                    <span>Topic mastery</span>
                    <strong>{masteryValue}%</strong>
                  </li>
                  <li>
                    <span>Treatment-plan threshold</span>
                    <strong>&lt; 60%</strong>
                  </li>
                  <li>
                    <span>Recommended focus</span>
                    <strong>{topicTitle}</strong>
                  </li>
                </ul>
              </div>

              <SessionAccuracyChart
                topicTitle={topicTitle}
                sessions={sessions}
                loading={sessionsLoading}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
