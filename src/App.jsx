import { useEffect, useMemo, useRef, useState } from 'react';
import { buildSchedule, COURSE_LIST, currentDayIndex, formatLongDate, formatShortDate, schedule as defaultSchedule, START_DATE } from './data/schedule.js';
import { getQuiz } from './data/quizzes.js';

const initialDay = defaultSchedule[currentDayIndex()];
const EMPTY_PROGRESS = { tasks: {}, quizzes: {}, rescheduled: {}, reviews: {}, capstoneLinks: {} };
const COURSE_IDS = COURSE_LIST.map(({ id }) => id);
const EMPTY_COURSE_PROGRESS = Object.fromEntries(COURSE_IDS.map((id) => [id, EMPTY_PROGRESS]));

function normalizeCourseProgress(value) {
  if (value?.courses && typeof value.courses === 'object') {
    return {
      activeCourseId: COURSE_IDS.includes(value.activeCourseId) ? value.activeCourseId : 'ai-engineer',
      courses: Object.fromEntries(COURSE_IDS.map((id) => [id, { ...EMPTY_PROGRESS, ...(value.courses[id] || {}) }])),
    };
  }
  // Older accounts stored AI Engineer progress as a flat object. Keep it intact in that course.
  return { activeCourseId: 'ai-engineer', courses: { ...EMPTY_COURSE_PROGRESS, 'ai-engineer': { ...EMPTY_PROGRESS, ...(value || {}) } } };
}

async function apiRequest(action, payload) {
  const response = await fetch(`./api.php?action=${action}`, {
    method: payload ? 'POST' : 'GET',
    credentials: 'same-origin',
    headers: payload ? { 'Content-Type': 'application/json', 'X-App-Request': '1' } : {},
    body: payload ? JSON.stringify(payload) : undefined,
  });
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('The server returned an unreadable response. Check that XAMPP is running and the API is available.');
  }
  if (!response.ok || data.error) throw new Error(data.error || 'The server could not complete that request.');
  return data;
}

function readProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem('ai-engineer-tracker-v1'));
    if (stored && typeof stored === 'object') return { ...EMPTY_PROGRESS, ...stored };
  } catch {
    // Ignore invalid or unavailable browser storage and start clean.
  }
  return EMPTY_PROGRESS;
}

function rebaseProgress(progress, fromSchedule, toSchedule) {
  const ids = new Map(fromSchedule.map((day, index) => [day.id, toSchedule[index]?.id]).filter(([, nextId]) => nextId));
  const tasks = Object.fromEntries(Object.entries(progress.tasks || {}).flatMap(([dayId, values]) => ids.has(dayId) ? [[ids.get(dayId), values]] : []));
  const quizzes = Object.fromEntries(Object.entries(progress.quizzes || {}).flatMap(([dayId, value]) => ids.has(dayId) ? [[ids.get(dayId), value]] : []));
  const rescheduled = Object.fromEntries(Object.entries(progress.rescheduled || {}).flatMap(([fromId, toId]) => ids.has(fromId) && ids.has(toId) ? [[ids.get(fromId), ids.get(toId)]] : []));
  const reviews = Object.fromEntries(Object.entries(progress.reviews || {}).flatMap(([reviewId, value]) => {
    const [dayId, interval] = reviewId.split(':');
    return ids.has(dayId) ? [[`${ids.get(dayId)}:${interval}`, value]] : [];
  }));
  return { ...progress, tasks, quizzes, rescheduled, reviews };
}

function Icon({ children, className = '' }) {
  return <span aria-hidden="true" className={`icon ${className}`}>{children}</span>;
}

function Importance({ level }) {
  const names = { easy: 'Easy', moderate: 'Moderate', critical: 'Extremely important' };
  return <span className={`importance ${level || 'easy'}`}><span className="importance-dot" />{names[level] || 'Easy'}</span>;
}

function ProgressBar({ value, label }) {
  const safeValue = Math.max(0, Math.min(100, value));
  return <div className="progress-track" role="progressbar" aria-label={label} aria-valuenow={Math.round(safeValue)} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${safeValue}%` }} /></div>;
}

function TaskCard({ task, checked, expanded, onToggle, onExpand }) {
  const duration = task.hours * 60;
  const durationLabel = duration % 60 ? `${Math.floor(duration / 60)}h ${duration % 60}m` : `${duration / 60} ${duration / 60 === 1 ? 'hour' : 'hours'}`;
  return <article className={`task-row ${checked ? 'checked' : ''} ${task.id === 'core' ? 'core-row' : ''}`}>
    <input type="checkbox" checked={checked} onChange={onToggle} aria-label={`${checked ? 'Mark incomplete' : 'Mark complete'}: ${task.label}`} />
    <div className="task-text">
      <button type="button" className="task-expand" aria-expanded={expanded} onClick={onExpand}><strong>{task.label}</strong><span aria-hidden="true">{expanded ? '−' : '+'}</span></button>
      <small>{task.description}</small>
      <span className="task-tags">{task.id === 'core' ? <Importance level={task.importance} /> : <Importance level="easy" />}{task.id === 'core' ? <span className="core-tag">Core task</span> : <span className="resource-tag">Learn</span>}</span>
      {expanded ? <div className="task-guide"><div className="task-guide-heading"><strong>How to complete this in {durationLabel}</strong><span>Time-boxed checklist</span></div><ol>{(task.steps || []).map((step, index) => <li key={`${task.id}-step-${index}`}><span className="task-step-time">{step.minutes} min</span><span><strong>{step.title}</strong><small>{step.detail}</small></span></li>)}</ol></div> : null}
    </div>
    <span className="task-duration">{task.hours} {task.hours === 1 ? 'hour' : 'hours'}</span>
  </article>;
}

function BookReading({ resource }) {
  const [open, setOpen] = useState(false);
  if (!resource) return null;
  return <section className="book-resource-note">
    <span className="book-resource-icon" aria-hidden="true">▤</span>
    <div className="book-resource-content">
      <small>OPTIONAL BOOK READING · {resource.section}</small>
      <button type="button" className="book-resource-toggle" aria-expanded={open} onClick={() => setOpen((wasOpen) => !wasOpen)}>
        <strong>{resource.title}</strong><span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      {open ? <div className="book-resource-lesson"><p>{resource.lesson}</p><strong className="book-code-heading">Code example · {resource.snippetSource ? 'short excerpt from the EPUB, with an added output line' : 'original example for this topic'}</strong><pre className="book-code"><code>{resource.snippet}</code></pre><small>{resource.snippetSource || 'This example is original study material aligned with the section topic, not copied from the book.'} Open the matching EPUB pages for the author’s full treatment. ASP.NET Core 3 examples may differ from current .NET.</small></div> : <small>Click to open the study note, code example, and matching EPUB section.</small>}
    </div>
  </section>;
}

function AuthScreen({ onAuthenticate, error, loading }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [startDate, setStartDate] = useState(START_DATE);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const register = mode === 'register';
  const submit = async (event) => {
    event.preventDefault();
    setFormError('');
    if (register && password !== confirmPassword) return setFormError('Your passwords do not match.');
    setBusy(true);
    try { await onAuthenticate(register ? 'register' : 'login', { name, email, password, start_date: startDate }); }
    catch (problem) { setFormError(problem.message); }
    finally { setBusy(false); }
  };
  return <main className="auth-shell"><section className="auth-brand-panel"><a className="auth-brand" href="#"><span className="brand-mark">A</span><span><strong>AI Engineer</strong><small>Learning plans</small></span></a><div className="auth-message"><span className="eyebrow">YOUR LEARNING WORKSPACE</span><h1>Build your AI engineering skills, one day at a time.</h1><p>Sign in to keep your schedule, quizzes, weekly reviews, and capstone progress together in your account.</p><div className="auth-feature"><span>✓</span><span><strong>Your progress, saved</strong><small>Pick up where you left off on this device.</small></span></div></div><small className="auth-footer">A focused path from Python foundations to a finished AI project.</small></section><section className="auth-form-panel"><form className="auth-card" onSubmit={submit}><span className="eyebrow">{register ? 'CREATE YOUR ACCOUNT' : 'WELCOME BACK'}</span><h2>{register ? 'Register' : 'Log in'}</h2><p>{register ? 'Create an account to start tracking your learning.' : 'Log in to open your learning dashboard.'}</p><div className="auth-mode"><button type="button" className={!register ? 'selected' : ''} onClick={() => { setMode('login'); setFormError(''); }}>Log in</button><button type="button" className={register ? 'selected' : ''} onClick={() => { setMode('register'); setFormError(''); }}>Register</button></div>{register ? <><label className="auth-field">Name<input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required maxLength={80} placeholder="Your name"/></label><label className="auth-field">Plan start date<input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} required/><small>Your selected course plans will use this date.</small></label></> : null}<label className="auth-field">Email address<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={190} placeholder="you@example.com"/></label><label className="auth-field">Password<input type="password" autoComplete={register ? 'new-password' : 'current-password'} value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} placeholder="At least 8 characters"/></label>{register ? <label className="auth-field">Confirm password<input type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required minLength={8} placeholder="Enter your password again"/></label> : null}{formError || error ? <div className="auth-error" role="alert">{formError || error}</div> : null}<button className="auth-submit" disabled={busy || loading}>{busy ? 'Please wait…' : loading ? 'Connecting…' : register ? 'Create account' : 'Log in'} <span>→</span></button><small className="auth-note">Accounts and progress are stored in your local XAMPP database.</small></form></section></main>;
}

function PasswordChangeScreen({ user, onChangePassword, onLogout }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (event) => {
    event.preventDefault(); setError('');
    if (newPassword !== confirmPassword) return setError('Your new passwords do not match.');
    if (user.mustChangePassword && newPassword === 'admin123') return setError('Choose a new password that differs from the temporary password.');
    setBusy(true);
    try { await onChangePassword(currentPassword, newPassword); }
    catch (problem) { setError(problem.message); }
    finally { setBusy(false); }
  };
  return <main className="auth-shell"><section className="auth-brand-panel"><a className="auth-brand" href="#"><span className="brand-mark">A</span><span><strong>AI Engineer</strong><small>Account security</small></span></a><div className="auth-message"><span className="eyebrow">{user.role === 'admin' ? 'ADMINISTRATOR ACCOUNT' : 'ACCOUNT SECURITY'}</span><h1>Set a new password to continue.</h1><p>This account is using a temporary password. Change it before opening the dashboard.</p></div><small className="auth-footer">Signed in as {user.email}</small></section><section className="auth-form-panel"><form className="auth-card" onSubmit={submit}><span className="eyebrow">PASSWORD UPDATE REQUIRED</span><h2>Choose a new password</h2><p>Use at least 8 characters. You’ll continue to your account once it’s updated.</p>{!user.mustChangePassword ? <label className="auth-field">Current password<input type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required/></label> : null}<label className="auth-field">New password<input type="password" autoComplete="new-password" minLength={8} maxLength={200} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required/></label><label className="auth-field">Confirm new password<input type="password" autoComplete="new-password" minLength={8} maxLength={200} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required/></label>{error ? <div className="auth-error" role="alert">{error}</div> : null}<button className="auth-submit" disabled={busy}>{busy ? 'Saving…' : 'Save new password'} <span>→</span></button><button className="auth-cancel" type="button" onClick={onLogout}>Log out</button></form></section></main>;
}

function AdminView({ users, loading, error, onRefresh, onCreateUser, onResetPassword, onDeleteUser, onLogout, adminUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [planStartDate, setPlanStartDate] = useState(START_DATE);
  const [notice, setNotice] = useState('');
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const create = async (event) => {
    event.preventDefault(); setNotice(''); setFormError(''); setBusy(true);
    try { await onCreateUser({ name, email, password, start_date: planStartDate }); setNotice(`Created ${email}. They must change this temporary password after logging in.`); setName(''); setEmail(''); setPassword(''); setPlanStartDate(START_DATE); }
    catch (problem) { setFormError(problem.message); }
    finally { setBusy(false); }
  };
  const reset = async (userId) => {
    const value = window.prompt('Enter a temporary password for this user (at least 8 characters):');
    if (value === null) return;
    try { await onResetPassword(userId, value); setNotice('Password reset. The user must choose a new password at next login.'); setFormError(''); }
    catch (problem) { setFormError(problem.message); }
  };
  const remove = async (user) => {
    if (!window.confirm(`Delete ${user.name} (${user.email}) and permanently remove their saved progress?`)) return;
    try { await onDeleteUser(user.id); setNotice(`Deleted ${user.email} and their saved progress.`); setFormError(''); }
    catch (problem) { setFormError(problem.message); }
  };
  return <main className="admin-shell"><header className="admin-topbar"><a className="auth-brand" href="#"><span className="brand-mark">A</span><span><strong>AI Engineer</strong><small>Admin workspace</small></span></a><div><span className="admin-identity">{adminUser.name} · {adminUser.email}</span><button className="signout-button" onClick={onLogout}>Log out</button></div></header><section className="admin-content"><div className="admin-page-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1>Registered users</h1><p>Manage accounts and review learning activity across the tracker.</p></div><button className="backup-button" onClick={onRefresh}>↻ Refresh list</button></div>
    {notice ? <div className="admin-notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div> : null}{formError || error ? <div className="auth-error" role="alert">{formError || error}</div> : null}
    <div className="admin-grid"><form className="create-user-card" onSubmit={create}><span className="eyebrow">NEW ACCOUNT</span><h2>Create a user</h2><p>New users must change this temporary password after their first login.</p><label className="auth-field">Full name<input value={name} onChange={(event) => setName(event.target.value)} required maxLength={80}/></label><label className="auth-field">Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={190}/></label><label className="auth-field">Plan start date<input type="date" value={planStartDate} onChange={(event) => setPlanStartDate(event.target.value)} required/></label><label className="auth-field">Temporary password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} maxLength={200}/></label><button className="auth-submit" disabled={busy}>{busy ? 'Creating…' : 'Create account'} <span>→</span></button></form>
    <section className="admin-users-panel"><div className="admin-users-title"><div><span className="eyebrow">ACCOUNT DIRECTORY</span><h2>{users.length} {users.length === 1 ? 'user' : 'users'}</h2></div><span className="admin-db-status">● Progress stored in MySQL</span></div>{loading ? <p className="admin-empty">Loading accounts…</p> : users.length ? <div className="admin-user-list">{users.map((user) => {
      const saved = user.progress || {};
      const data = saved.courses?.['ai-engineer'] || saved;
      const userPlan = buildSchedule(user.startDate || START_DATE);
      const completed = Object.values(data.tasks || {}).reduce((sum, dayTasks) => sum + Object.values(dayTasks || {}).filter(Boolean).length, 0);
      const total = userPlan.schedule.reduce((sum, day) => sum + day.tasks.length, 0);
      const quizResults = Object.values(data.quizzes || {});
      const passed = quizResults.filter((item) => item.passed).length;
      const capstoneDone = Object.values(data.capstone || {}).filter(Boolean).length;
      return <details className="admin-user" key={user.id}><summary><span className="user-avatar">{user.name.slice(0, 1).toUpperCase()}</span><span className="admin-user-main"><strong>{user.name}</strong><small>{user.email} · starts {formatShortDate(user.startDate || START_DATE)}</small></span><span className="admin-user-metric"><b>{Math.round(completed / total * 100)}%</b><small>activities</small></span><span className="admin-user-metric"><b>{passed}/{quizResults.length}</b><small>quizzes passed</small></span><span className="admin-chevron">⌄</span></summary><div className="admin-user-details"><div className="admin-progress-line"><ProgressBar value={completed / total * 100} label={`${user.name} activity progress`}/><span>{completed}/{total} activities</span></div><div className="user-detail-stats"><span><strong>{passed}</strong> quizzes passed ({quizResults.length} taken)</span><span><strong>{capstoneDone}/18</strong> capstone deliverables</span><span><strong>{Object.keys(data.rescheduled || {}).length}</strong> tasks rescheduled</span><span><strong>{user.updatedAt ? new Date(user.updatedAt.replace(' ', 'T') + 'Z').toLocaleString() : 'No progress yet'}</strong> last progress update</span></div><details className="admin-week-details"><summary>View weekly tracking</summary><div>{userPlan.weeks.map((week) => { const done = week.days.reduce((sum, day) => sum + day.tasks.filter((task) => data.tasks?.[day.id]?.[task.id]).length, 0); const count = week.days.reduce((sum, day) => sum + day.tasks.length, 0); const quizzes = week.days.filter((day) => data.quizzes?.[day.id]); return <div className="admin-week-row" key={week.number}><span>Week {week.number} · {week.title}</span><span>{done}/{count} activities · {quizzes.filter((day) => data.quizzes[day.id].passed).length}/{quizzes.length} quizzes passed</span></div>; })}</div></details><div className="admin-user-actions"><button className="secondary-button" onClick={() => reset(user.id)}>Reset password</button><button className="delete-user-button" onClick={() => remove(user)}>Delete account</button></div></div></details>;
    })}</div> : <p className="admin-empty">No user accounts yet. Create one using the form.</p>}</section></div></section></main>;
}

function Quiz({ day, quizResult, onSave }) {
  const questions = useMemo(() => getQuiz(day.quizTopic, day.week + Number(day.date.slice(-2))), [day]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    const latestAttempt = quizResult?.attempts?.at(-1);
    setAnswers(latestAttempt?.answers || {});
    setResult(latestAttempt ? { score: latestAttempt.score, total: latestAttempt.total, passed: latestAttempt.passed, attempts: quizResult.attempts } : null);
  }, [day.id, quizResult?.attempts?.length]);

  const submit = (event) => {
    event.preventDefault();
    if (Object.keys(answers).length !== questions.length) return;
    const score = questions.reduce((sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0), 0);
    const passed = score >= Math.ceil(questions.length * 0.67);
    const attempts = [...(quizResult?.attempts || []), { score, total: questions.length, passed, answers: { ...answers }, at: new Date().toISOString() }];
    const outcome = { score, total: questions.length, passed, attempts };
    setResult(outcome);
    onSave(day.id, outcome);
  };

  return (
    <section className="quiz-panel" aria-live="polite">
      <div className="quiz-heading">
        <div><span className="eyebrow">CORE TASK CHECK</span><h3>Quick knowledge check</h3></div>
      <span className="quiz-count">{questions.length} questions · pass {Math.ceil(questions.length * 0.67)} to complete</span>
      </div>
      {quizResult && !result ? <div className={quizResult.passed ? 'passed-note' : 'retry-note'}><span className="passed-mark">{quizResult.passed ? '✓' : '↻'}</span><div><strong>{quizResult.passed ? 'Check passed' : 'Keep practising'}</strong><span>Latest score: {quizResult.score}/{quizResult.total} · {quizResult.attempts?.length || 1} attempt{(quizResult.attempts?.length || 1) === 1 ? '' : 's'}. Review the explanations below, then try again.</span></div></div> : null}
      <form onSubmit={submit}>
        {questions.map((question, questionIndex) => (
          <fieldset className="question" key={`${day.id}-${questionIndex}`}>
            <legend><span className="question-number">0{questionIndex + 1}</span>{question.q}</legend>
            <div className="answer-list">
              {question.options.map((option, optionIndex) => (
                <label className={`answer-option ${answers[questionIndex] === optionIndex ? 'selected' : ''}`} key={option}>
                  <input type="radio" name={`question-${questionIndex}`} checked={answers[questionIndex] === optionIndex} onChange={() => setAnswers((previous) => ({ ...previous, [questionIndex]: optionIndex }))} />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {result && answers[questionIndex] !== undefined ? <div className={`answer-feedback ${answers[questionIndex] === question.answer ? 'correct' : 'incorrect'}`}><strong>{answers[questionIndex] === question.answer ? 'Correct answer' : `Correct answer: ${question.options[question.answer]}`}</strong><p>{question.why}</p></div> : null}
          </fieldset>
        ))}
        <div className="quiz-footer">
          <span className="muted">{Object.keys(answers).length} of {questions.length} answered</span>
          {!result ? <button className="primary-button" type="submit" disabled={Object.keys(answers).length !== questions.length}>Check answers <span aria-hidden="true">→</span></button> : <button className="primary-button" type="button" onClick={() => { setAnswers({}); setResult(null); }}>Try again <span aria-hidden="true">↻</span></button>}
        </div>
      </form>
      {result ? <div className={`result-banner ${result.passed ? 'success' : 'retry'}`} role="status"><strong>{result.passed ? 'Nice work — check passed.' : 'Review the explanations and try again.'}</strong><span>You scored {result.score} out of {result.total}. Attempt {result.attempts.length} is saved to your progress.</span></div> : null}
    </section>
  );
}

const CAPSTONE_MILESTONES = [
  { id: 'scope', title: 'Define the assistant and its sources', weeks: 'Week 9', items: ['Write a one page project plan', 'Collect a small set of source documents', 'List the questions the assistant should answer'] },
  { id: 'retrieval', title: 'Build document search', weeks: 'Weeks 9–10', items: ['Prepare and chunk the documents', 'Create embeddings and a searchable index', 'Show the passages retrieved for a question'] },
  { id: 'grounded', title: 'Generate sourced answers', weeks: 'Weeks 10–11', items: ['Connect retrieved passages to an LLM', 'Return answers with source references', 'Create five questions with expected evidence'] },
  { id: 'evaluate', title: 'Evaluate and improve answer quality', weeks: 'Week 11', items: ['Score retrieval and answer quality', 'Compare one retrieval improvement', 'Document limitations and failure cases'] },
  { id: 'app', title: 'Build and test the application', weeks: 'Week 12', items: ['Expose the assistant through an API', 'Add a simple user interface', 'Test errors, privacy, and the full user flow'] },
  { id: 'publish', title: 'Package and present the project', weeks: 'Week 13', items: ['Write setup instructions and project README', 'Add sample questions and answers', 'Record a demo or prepare a local walkthrough'] },
];

function CapstoneView({ progress, onToggle, onOpenWeek, onSaveLink }) {
  const checks = progress.capstone || {};
  const total = CAPSTONE_MILESTONES.reduce((sum, milestone) => sum + milestone.items.length, 0);
  const done = Object.values(checks).filter(Boolean).length;
  return <section className="capstone-view">
    <div className="feature-intro"><span className="eyebrow">FINAL PROJECT · DOCUMENT ASSISTANT</span><h2>Capstone milestones</h2><p>Build a document question answering assistant that retrieves relevant passages, responds with source references, and is easy to run and evaluate.</p><div className="capstone-summary"><ProgressBar value={done / total * 100} label="Capstone deliverable progress"/><strong>{done} of {total} deliverables complete</strong></div></div>
    <div className="milestone-list">{CAPSTONE_MILESTONES.map((milestone, index) => {
      const completed = milestone.items.filter((_, itemIndex) => checks[`${milestone.id}-${itemIndex}`]).length;
      return <article className={`milestone-card ${completed === milestone.items.length ? 'complete' : ''}`} key={milestone.id}><div className="milestone-heading"><span className="milestone-number">{String(index + 1).padStart(2, '0')}</span><div><span className="eyebrow">{milestone.weeks}</span><h3>{milestone.title}</h3></div><span className="milestone-count">{completed}/{milestone.items.length}</span></div><div className="deliverable-list">{milestone.items.map((item, itemIndex) => { const key = `${milestone.id}-${itemIndex}`; const link = progress.capstoneLinks?.[key] || ''; return <div key={key} className={`deliverable-entry ${checks[key] ? 'checked' : ''}`}><label className="deliverable"><input type="checkbox" checked={Boolean(checks[key])} onChange={() => onToggle(key)}/><span>{item}</span></label><div className="deliverable-link-row"><input type="url" aria-label={`Link for ${item}`} placeholder="Add a link to code, document, or demo" value={link} onChange={(event) => onSaveLink(key, event.target.value)}/>{link ? <a href={link} target="_blank" rel="noreferrer">Open ↗</a> : null}</div></div>; })}</div><button className="milestone-week-link" onClick={() => onOpenWeek(Number(milestone.weeks.match(/\d+/)?.[0] || 13))}>Open related study week →</button></article>;
    })}</div>
    <button className="secondary-button capstone-schedule-link" onClick={() => onOpenWeek(13)}>Open final study week <span>→</span></button>
  </section>;
}

function WeeklyReview({ week, progress, onChangeWeek, onOpenDay, onToggleReview, schedule, weeks }) {
  const days = week.days.filter((day) => !day.rest);
  const tasksDone = days.reduce((sum, day) => sum + day.tasks.filter((task) => progress.tasks[day.id]?.[task.id]).length, 0);
  const taskCount = days.reduce((sum, day) => sum + day.tasks.length, 0);
  const hoursDone = days.reduce((sum, day) => sum + day.tasks.reduce((daySum, task) => daySum + (progress.tasks[day.id]?.[task.id] ? task.hours : 0), 0), 0);
  const quizzes = days.filter((day) => progress.quizzes[day.id]);
  const passed = quizzes.filter((day) => progress.quizzes[day.id].passed).length;
  const nextTasks = days.flatMap((day) => day.tasks.filter((task) => !progress.tasks[day.id]?.[task.id]).map((task) => ({ day, task }))).slice(0, 4);
  const followingWeek = weeks[week.number];
  return <section className="weekly-review">
    <div className="review-selector"><div><span className="eyebrow">WEEKLY REFLECTION</span><h2>Week {week.number} review</h2><p>{formatShortDate(week.dateStart)} – {formatShortDate(week.dateEnd)} · {week.title}</p></div><label className="week-picker-label">Choose week<select className="week-select" value={week.number} onChange={(event) => onChangeWeek(Number(event.target.value))}>{weeks.map((item) => <option value={item.number} key={item.number}>Week {item.number}</option>)}</select></label></div>
    <div className="review-metrics"><article><span>Study hours</span><strong>{hoursDone}<small> / 15h</small></strong><ProgressBar value={hoursDone / 15 * 100} label="Weekly hours complete" /></article><article><span>Activities complete</span><strong>{tasksDone}<small> / {taskCount}</small></strong><ProgressBar value={tasksDone / taskCount * 100} label="Weekly activities complete" /></article><article><span>Knowledge checks</span><strong>{passed}<small> passed · {quizzes.length} taken</small></strong><p>{quizzes.length ? `${quizzes.reduce((sum, day) => sum + progress.quizzes[day.id].score, 0)} / ${quizzes.reduce((sum, day) => sum + progress.quizzes[day.id].total, 0)} total answers correct` : 'No checks taken yet'}</p></article></div>
    <div className="review-columns">
      <article className="review-card"><span className="eyebrow">WEEKLY SUMMARY</span><h3>{tasksDone ? 'What you finished' : 'Ready for your first check-off?'}</h3>
        {quizzes.length ? <div className="quiz-review-list"><strong>Quiz results</strong>{quizzes.map((day) => <div key={day.id}><span>{day.title}</span><b className={progress.quizzes[day.id].passed ? 'quiz-pass' : 'quiz-retry'}>{progress.quizzes[day.id].passed ? 'Passed' : 'Retry'} · {progress.quizzes[day.id].score}/{progress.quizzes[day.id].total}</b></div>)}</div> : null}
        {days.map((day) => { const completed = day.tasks.filter((task) => progress.tasks[day.id]?.[task.id]); return completed.length ? <div className="review-day" key={day.id}><strong>{formatShortDate(day.date)} · {day.title}</strong><ul>{completed.map((task) => <li key={task.id}>{task.label}</li>)}</ul></div> : null; })}
        {!tasksDone ? <p className="review-empty">Completed tasks will appear here as you check them off.</p> : null}
      </article>
      <article className="review-card next-review"><span className="eyebrow">WHAT’S NEXT</span><h3>{nextTasks.length ? 'Pick up where you left off' : followingWeek ? `Continue to week ${followingWeek.number}` : 'Plan complete'}</h3>
        {days.flatMap((day) => (day.spacedReviews || []).map((review) => ({ day, review }))).filter(({ day, review }) => !progress.reviews?.[`${day.id}:${review.interval}`]).slice(0, 3).length ? <div className="spaced-review-list"><strong>Spaced review · recall from memory</strong>{days.flatMap((day) => (day.spacedReviews || []).map((review) => ({ day, review }))).filter(({ day, review }) => !progress.reviews?.[`${day.id}:${review.interval}`]).slice(0, 3).map(({ day, review }) => <label key={`${day.id}:${review.interval}`} className="spaced-review-item"><input type="checkbox" checked={Boolean(progress.reviews?.[`${day.id}:${review.interval}`])} onChange={() => onToggleReview(`${day.id}:${review.interval}`)}/><span><b>{review.sourceTitle}</b><small>Review {review.interval} study sessions later · Recall the key idea without looking.</small></span></label>)}</div> : null}
        {nextTasks.length ? nextTasks.map(({ day, task }) => { const assignedDay = progress.rescheduled?.[day.id] ? schedule.find((item) => item.id === progress.rescheduled[day.id]) : day; return <button className="next-task" key={`${day.id}-${task.id}`} onClick={() => onOpenDay(assignedDay)}><span><strong>{task.label}</strong><small>{assignedDay === day ? formatShortDate(day.date) : `Catch-up · ${formatShortDate(assignedDay.date)}`} · {assignedDay.title}</small></span><span>→</span></button>; }) : followingWeek ? <p className="review-empty">{followingWeek.title} starts {formatShortDate(followingWeek.dateStart)}. Open the schedule to see its sessions.</p> : <p className="review-empty">You have completed all planned weeks.</p>}
      </article>
    </div>
  </section>;
}

export default function App() {
  const [activeCourseId, setActiveCourseId] = useState('ai-engineer');
  const [courseProgress, setCourseProgress] = useState(EMPTY_COURSE_PROGRESS);
  const [auth, setAuth] = useState({ loading: true, user: null, error: '' });
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [view, setView] = useState('dashboard');
  const [selectedId, setSelectedId] = useState(initialDay.id);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizDayId, setQuizDayId] = useState(null);
  const [expandedTaskId, setExpandedTaskId] = useState(null);
  const [selectedWeek, setSelectedWeek] = useState(1);
  const importInput = useRef(null);
  const startDate = auth.user?.startDate || START_DATE;
  const progress = courseProgress[activeCourseId] || EMPTY_PROGRESS;
  const course = COURSE_LIST.find((item) => item.id === activeCourseId) || COURSE_LIST[0];
  const plan = useMemo(() => buildSchedule(startDate, activeCourseId), [startDate, activeCourseId]);
  const { schedule, weeks } = plan;

  useEffect(() => {
    let active = true;
    apiRequest('me').then((data) => {
      if (!active) return;
      setAuth({ loading: false, user: data.user, error: '' });
      if (data.user) {
        const saved = normalizeCourseProgress(data.progress);
        setCourseProgress(saved.courses);
        setActiveCourseId(saved.activeCourseId);
      }
    }).catch((problem) => { if (active) setAuth({ loading: false, user: null, error: problem.message }); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!auth.user) return;
    const today = schedule[currentDayIndex(schedule, startDate)];
    setSelectedId(today.id);
    setSelectedWeek(today.week);
  }, [auth.user?.id, startDate]);

  useEffect(() => {
    if (!auth.user || auth.loading || auth.user.role === 'admin' || auth.user.mustChangePassword) return undefined;
    const timer = window.setTimeout(() => apiRequest('save-progress', { progress: { version: 2, activeCourseId, courses: courseProgress } }).catch((problem) => console.error('Progress could not be synced:', problem)), 300);
    return () => window.clearTimeout(timer);
  }, [courseProgress, activeCourseId, auth.user, auth.loading]);

  const loadAdminUsers = async () => {
    setAdminLoading(true); setAdminError('');
    try { const result = await apiRequest('admin-users'); setAdminUsers(result.users); }
    catch (problem) { setAdminError(problem.message); }
    finally { setAdminLoading(false); }
  };

  useEffect(() => {
    if (auth.user?.role === 'admin' && !auth.user.mustChangePassword) loadAdminUsers();
  }, [auth.user?.id, auth.user?.role, auth.user?.mustChangePassword]);

  const authenticate = async (action, credentials) => {
    const result = await apiRequest(action, credentials);
    let savedProgress = result.progress;
    if (!savedProgress && result.user.role !== 'admin') {
      const localProgress = readProgress();
      const hasLocalProgress = Object.keys(localProgress.tasks || {}).length || Object.keys(localProgress.quizzes || {}).length || Object.keys(localProgress.capstone || {}).length;
      if (hasLocalProgress && window.confirm('Progress was found in this browser. Copy it into this account?')) {
        const aiProgress = rebaseProgress(localProgress, buildSchedule(START_DATE).schedule, buildSchedule(result.user.startDate || START_DATE).schedule);
        savedProgress = { version: 2, activeCourseId: 'ai-engineer', courses: { ...EMPTY_COURSE_PROGRESS, 'ai-engineer': aiProgress } };
        await apiRequest('save-progress', { progress: savedProgress });
      }
    }
    const normalized = normalizeCourseProgress(savedProgress);
    setCourseProgress(normalized.courses);
    setActiveCourseId(normalized.activeCourseId);
    setAuth({ loading: false, user: result.user, error: '' });
  };

  const logout = async () => {
    try { await apiRequest('logout', {}); } catch (problem) { console.error('Sign out failed:', problem); }
    setCourseProgress(EMPTY_COURSE_PROGRESS);
    setActiveCourseId('ai-engineer');
    setAuth({ loading: false, user: null, error: '' });
  };

  const changePassword = async (currentPassword, newPassword) => {
    const result = await apiRequest('change-password', { current_password: currentPassword, new_password: newPassword });
    setAuth((previous) => ({ ...previous, user: result.user }));
  };

  const changePlanStartDate = async (nextStartDate) => {
    if (!nextStartDate || nextStartDate === startDate) return;
    try {
      const nextCourseProgress = Object.fromEntries(COURSE_IDS.map((id) => [id,
        rebaseProgress(courseProgress[id] || EMPTY_PROGRESS, buildSchedule(startDate, id).schedule, buildSchedule(nextStartDate, id).schedule),
      ]));
      const nextPlan = buildSchedule(nextStartDate, activeCourseId);
      const result = await apiRequest('update-start-date', { start_date: nextStartDate, progress: { version: 2, activeCourseId, courses: nextCourseProgress } });
      setCourseProgress(nextCourseProgress);
      setAuth((previous) => ({ ...previous, user: result.user }));
      const today = nextPlan.schedule[currentDayIndex(nextPlan.schedule, nextStartDate)];
      setSelectedId(today.id);
      setSelectedWeek(today.week);
    } catch (problem) {
      window.alert(`Could not update your plan start date. ${problem.message}`);
    }
  };

  const createUser = async (account) => { await apiRequest('admin-create-user', account); await loadAdminUsers(); };
  const resetUserPassword = async (userId, newPassword) => { await apiRequest('admin-update-password', { user_id: userId, new_password: newPassword }); await loadAdminUsers(); };
  const deleteUser = async (userId) => { await apiRequest('admin-delete-user', { user_id: userId }); await loadAdminUsers(); };

  if (!auth.user) return <AuthScreen onAuthenticate={authenticate} error={auth.error} loading={auth.loading} />;
  if (auth.user.mustChangePassword) return <PasswordChangeScreen user={auth.user} onChangePassword={changePassword} onLogout={logout} />;
  if (auth.user.role === 'admin') return <AdminView users={adminUsers} loading={adminLoading} error={adminError} onRefresh={loadAdminUsers} onCreateUser={createUser} onResetPassword={resetUserPassword} onDeleteUser={deleteUser} onLogout={logout} adminUser={auth.user} />;

  const selectedDay = schedule.find((day) => day.id === selectedId) || schedule[currentDayIndex(schedule, startDate)] || initialDay;
  const week = weeks[selectedDay.week - 1];
  const selectedTasks = progress.tasks[selectedDay.id] || {};
  const movedOut = progress.rescheduled || {};
  const movedSources = schedule.filter((day) => movedOut[day.id] === selectedDay.id);
  const movedTaskRows = movedSources.flatMap((sourceDay) => sourceDay.tasks.filter((task) => !progress.tasks[sourceDay.id]?.[task.id]).map((task) => ({ task, sourceDay })));
  const visibleTasks = selectedDay.tasks.filter((task) => movedOut[selectedDay.id] === undefined);
  const totalHours = schedule.reduce((sum, day) => sum + day.hours, 0);
  const completedHours = schedule.reduce((sum, day) => sum + day.tasks.reduce((daySum, task) => daySum + (progress.tasks[day.id]?.[task.id] ? task.hours : 0), 0), 0);
  const completionPercent = totalHours ? (completedHours / totalHours) * 100 : 0;
  const completedStudyDays = week.days.filter((day) => !day.rest && day.tasks.every((task) => progress.tasks[day.id]?.[task.id])).length;
  const weekCompletedHours = week.days.reduce((sum, day) => sum + day.tasks.reduce((daySum, task) => daySum + (progress.tasks[day.id]?.[task.id] ? task.hours : 0), 0), 0);
  const weekCompletedTasks = week.days.reduce((sum, day) => sum + day.tasks.filter((task) => progress.tasks[day.id]?.[task.id]).length, 0);
  const weekTaskCount = week.days.reduce((sum, day) => sum + day.tasks.length, 0);
  const checkedCoreCount = week.days.filter((day) => !day.rest && progress.tasks[day.id]?.core).length;
  const passedQuizCount = Object.values(progress.quizzes).filter((quiz) => quiz.passed).length;
  const weekPassedQuizCount = week.days.filter((day) => progress.quizzes[day.id]?.passed).length;
  const currentWeekDay = week.days.findIndex((day) => day.id === selectedDay.id);
  const taskItemKey = (dayId, taskId) => `${activeCourseId}:${dayId}:${taskId}`;

  const selectDay = (day) => {
    setSelectedId(day.id);
    setSelectedWeek(day.week);
    setQuizOpen(false);
    setQuizDayId(null);
  };

  const updateProgress = (updater) => setCourseProgress((previous) => ({
    ...previous,
    [activeCourseId]: typeof updater === 'function' ? updater(previous[activeCourseId] || EMPTY_PROGRESS) : updater,
  }));

  const toggleTask = (dayId, taskId) => {
    updateProgress((previous) => {
      const dayTasks = { ...(previous.tasks[dayId] || {}) };
      if (dayTasks[taskId]) delete dayTasks[taskId]; else dayTasks[taskId] = true;
      const next = { ...previous.tasks, [dayId]: dayTasks };
      if (!Object.keys(dayTasks).length) delete next[dayId];
      return { ...previous, tasks: next };
    });
  };

  const rescheduleUnfinished = (day) => {
    const next = schedule.slice(schedule.findIndex((item) => item.id === day.id) + 1).find((item) => !item.rest);
    if (!next) return;
    updateProgress((previous) => ({ ...previous, rescheduled: { ...(previous.rescheduled || {}), [day.id]: next.id } }));
    selectDay(next);
  };

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify({ app: 'ai-engineer-tracker', version: 2, courseId: activeCourseId, startDate, exportedAt: new Date().toISOString(), progress }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeCourseId}-progress-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importProgress = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const backup = JSON.parse(await file.text());
      const data = backup.app === 'ai-engineer-tracker' ? backup.progress : backup;
      if (!data || typeof data !== 'object' || !data.tasks || typeof data.tasks !== 'object' || !data.quizzes || typeof data.quizzes !== 'object') throw new Error('This file is not a valid progress backup.');
      if (window.confirm('Import this backup and replace progress saved in this browser?')) {
        const backupStart = backup.startDate || START_DATE;
        const targetCourse = COURSE_IDS.includes(backup.courseId) ? backup.courseId : 'ai-engineer';
        const imported = rebaseProgress({ ...EMPTY_PROGRESS, ...data }, buildSchedule(backupStart, targetCourse).schedule, buildSchedule(startDate, targetCourse).schedule);
        setCourseProgress((previous) => ({ ...previous, [targetCourse]: { ...EMPTY_PROGRESS, ...imported, rescheduled: imported.rescheduled || {} } }));
      }
    } catch (error) {
      window.alert(error.message || 'Could not read this progress backup.');
    }
    event.target.value = '';
  };

  const saveQuiz = (dayId, result) => updateProgress((previous) => ({ ...previous, quizzes: { ...previous.quizzes, [dayId]: result } }));
  const toggleCapstone = (key) => updateProgress((previous) => ({ ...previous, capstone: { ...(previous.capstone || {}), [key]: !previous.capstone?.[key] } }));
  const saveCapstoneLink = (key, url) => updateProgress((previous) => ({ ...previous, capstoneLinks: { ...(previous.capstoneLinks || {}), [key]: url } }));
  const toggleReview = (key) => updateProgress((previous) => ({ ...previous, reviews: { ...(previous.reviews || {}), [key]: !previous.reviews?.[key] } }));
  const currentWeek = weeks[selectedWeek - 1];

  return (
    <div className={`app-shell course-theme-${activeCourseId}`}>
      <aside className="sidebar">
        <a className="brand" href="#dashboard" onClick={(event) => { event.preventDefault(); setView('dashboard'); }}>
          <span className="brand-mark">{activeCourseId === 'python' ? 'Py' : activeCourseId === 'react' ? 'R' : activeCourseId === 'typescript' ? 'TS' : activeCourseId === 'cybersecurity' ? 'CS' : activeCourseId === 'csharp' ? 'C#' : 'A'}</span>
          <span><strong>{course.name}</strong><small>{weeks.length}-week learning plan</small></span>
        </a>
        <label className="course-switch-label"><span>ACTIVE COURSE</span><select aria-label="Choose learning course" value={activeCourseId} onChange={(event) => {
          const nextId = event.target.value;
          const nextPlan = buildSchedule(startDate, nextId);
          setActiveCourseId(nextId);
          if (view === 'capstone' && nextId !== 'ai-engineer') setView('dashboard');
          const today = nextPlan.schedule[currentDayIndex(nextPlan.schedule, startDate)];
          setSelectedId(today.id); setSelectedWeek(today.week); setQuizOpen(false); setQuizDayId(null);
        }}>{COURSE_LIST.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          <button className={view === 'dashboard' ? 'nav-item active' : 'nav-item'} onClick={() => setView('dashboard')}><Icon>▦</Icon>Dashboard</button>
          <button className={view === 'schedule' ? 'nav-item active' : 'nav-item'} onClick={() => setView('schedule')}><Icon>▣</Icon>Study schedule</button>
          <button className={view === 'checks' ? 'nav-item active' : 'nav-item'} onClick={() => setView('checks')}><Icon>◉</Icon>Knowledge checks <span className="nav-count">{passedQuizCount}</span></button>
          <button className={view === 'weekly' ? 'nav-item active' : 'nav-item'} onClick={() => setView('weekly')}><Icon>▤</Icon>Weekly reviews</button>
          {activeCourseId === 'ai-engineer' ? <button className={view === 'capstone' ? 'nav-item active' : 'nav-item'} onClick={() => setView('capstone')}><Icon>◆</Icon>Capstone tracker</button> : null}
        </nav>
        <div className="sidebar-divider" />
        <div className="sidebar-label">YOUR TARGET</div>
        <label className="sidebar-plan-date"><span>PLAN START</span><input type="date" value={startDate} onChange={(event) => changePlanStartDate(event.target.value)} aria-label="Choose your plan start date" /></label>
        <strong className="target-name">{course.title}</strong>
        <span className="target-dates">Ends {formatLongDate(schedule[schedule.length - 1].date)}</span>
        <ProgressBar value={completionPercent} label="Overall study-hour progress" />
        <span className="target-progress">{completedHours} of {totalHours} study hours</span>
        <div className="sidebar-bottom"><span className="sparkle">✳</span><span><strong>Keep showing up.</strong><small>A small step each day adds up.</small></span></div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div><span className="top-date">{formatLongDate(selectedDay.date).toUpperCase()}</span><span className="saved-label"><span /> Saved to your account · {auth.user.name}</span></div>
          <div className="top-actions"><button className="backup-button" onClick={exportProgress}>↓ Export backup</button><button className="backup-button" onClick={() => importInput.current?.click()}>↑ Import backup</button><input ref={importInput} type="file" accept="application/json,.json" onChange={importProgress} hidden /><button className="today-button" onClick={() => selectDay(schedule[currentDayIndex(schedule, startDate)])}><Icon>▣</Icon> Jump to today</button><button className="signout-button" onClick={logout}>Log out</button></div>
        </header>

        <div className="page-title"><div><h1>{view === 'schedule' ? `${course.name} study schedule` : view === 'checks' ? `${course.name} knowledge checks` : view === 'weekly' ? `${course.name} weekly reviews` : view === 'capstone' ? 'Capstone tracker' : `${course.name} dashboard`}</h1><p>{course.description}</p></div></div>

        {view === 'capstone' ? <CapstoneView progress={progress} onToggle={toggleCapstone} onSaveLink={saveCapstoneLink} onOpenWeek={(number) => { setSelectedWeek(number); setView('schedule'); }} /> : view === 'weekly' ? <WeeklyReview week={weeks[selectedWeek - 1]} progress={progress} schedule={schedule} weeks={weeks} onToggleReview={toggleReview} onChangeWeek={setSelectedWeek} onOpenDay={(day) => { selectDay(day); setView('dashboard'); }} /> : view === 'checks' ? (
          <section className="checks-view">
            <div className="checks-intro"><span className="eyebrow">QUIZ LIBRARY</span><h2>Unlocked knowledge checks</h2><p>Finish a core task from your schedule to unlock its short quiz. Results are saved on this device.</p></div>
            <div className="check-list">
              {schedule.filter((day) => !day.rest).map((day) => {
                const unlocked = Boolean(progress.tasks[day.id]?.core);
                const result = progress.quizzes[day.id];
                return <button className={`check-row ${unlocked ? 'unlocked' : 'locked'}`} key={day.id} onClick={() => { selectDay(day); setView('dashboard'); setQuizOpen(unlocked); }} disabled={!unlocked}>
                  <span className={`check-state ${result?.passed ? 'passed' : ''}`}>{result?.passed ? '✓' : unlocked ? '→' : '•'}</span>
                  <span className="check-copy"><strong>{day.title}</strong><small>Week {day.week} · {formatShortDate(day.date)} · {unlocked ? (result?.passed ? `Passed ${result.score}/${result.total}` : 'Ready to take') : 'Finish the core task to unlock'}</small></span>
                  <span className="check-action">{unlocked ? 'Open check' : 'Locked'}</span>
                </button>;
              })}
            </div>
          </section>
        ) : view === 'schedule' ? (
          <div className="schedule-view">
            <section className="week-overview">
              <div className="week-top"><div><span className="eyebrow">YOUR PLAN</span><h2>{weeks.length} weeks · {weeks.length * 15} hours</h2><p>Five 2-hour sessions, one 5-hour build day, and Sunday for rest.</p></div>
                <label className="week-picker-label">Choose week<select className="week-select" value={selectedWeek} onChange={(event) => setSelectedWeek(Number(event.target.value))}>{weeks.map((item) => <option key={item.number} value={item.number}>Week {item.number}</option>)}</select></label>
              </div>
              <div className="week-track" aria-label={`All ${weeks.length} weeks`}>{weeks.map((item) => <button key={item.number} className={`week-segment ${item.number === selectedWeek ? 'current' : item.days.every((day) => day.rest || day.tasks.every((task) => progress.tasks[day.id]?.[task.id])) ? 'complete' : ''}`} onClick={() => setSelectedWeek(item.number)} aria-label={`Week ${item.number}: ${item.title}`} />)}</div>
              <div className="week-meta"><span>Week {currentWeek.number} · {formatShortDate(currentWeek.dateStart)} – {formatShortDate(currentWeek.dateEnd)}</span><span>{currentWeek.title}</span></div>
            </section>
            <section className="schedule-list">
              {currentWeek.days.map((day) => {
                const isSelected = day.id === selectedId;
                const allDone = !day.rest && day.tasks.every((task) => progress.tasks[day.id]?.[task.id]);
                const quiz = progress.quizzes[day.id];
                return <button key={day.id} className={`schedule-day ${isSelected ? 'selected' : ''} ${day.rest ? 'rest-day' : ''}`} onClick={() => selectDay(day)}>
                  <span className="schedule-date"><strong>{day.weekday.slice(0, 3)}</strong><span>{formatShortDate(day.date)}</span></span>
                  <span className="schedule-day-copy"><strong>{day.title}</strong><small>{day.rest ? 'A planned day off' : movedOut[day.id] ? `Moved to ${formatShortDate(schedule.find((item) => item.id === movedOut[day.id])?.date || day.date)}` : day.description}</small></span>
                  {day.rest ? <span className="schedule-hours rest-pill">Rest</span> : <span className="schedule-hours">{allDone ? '✓ Done' : `${day.hours}h`}{quiz?.passed ? <small>Quiz passed</small> : null}</span>}
                </button>;
              })}
            </section>
          </div>
        ) : (
          <>
            <section className="today-hero">
              <div className="hero-copy"><span className="eyebrow">WEEK {selectedDay.week} <span>·</span> DAY {schedule.findIndex((day) => day.id === selectedDay.id) + 1} OF {schedule.length}</span><h2>{selectedDay.rest ? 'Take a breather' : selectedDay.title}</h2><p>{selectedDay.rest ? selectedDay.description : selectedDay.description}</p></div>
              <div className="hero-hours"><strong>{selectedDay.hours === 0 ? 'Rest' : `${selectedDay.hours}h`}</strong><span>{selectedDay.hours === 5 ? 'project day' : selectedDay.hours === 0 ? 'planned today' : 'planned today'}</span></div>
            </section>

            <div className="dashboard-grid">
              <section className="today-section">
                <div className="section-title"><div><h2>Today’s plan</h2><p>{selectedDay.rest ? 'No tasks today. Your weekly target is spread across six study days.' : movedTaskRows.length ? 'Complete today’s activities and any catch-up tasks listed below.' : `Complete both activities to log ${selectedDay.hours} planned study hours.`}</p></div>
                  <div className="day-switcher"><button aria-label="Previous day" onClick={() => selectDay(schedule[Math.max(0, schedule.findIndex((day) => day.id === selectedId) - 1)])}>←</button><button aria-label="Next day" onClick={() => selectDay(schedule[Math.min(schedule.length - 1, schedule.findIndex((day) => day.id === selectedId) + 1)])}>→</button></div>
                </div>
                {selectedDay.rest ? <div className="rest-card"><span className="rest-icon">☼</span><div><strong>Rest is part of the plan</strong><p>Take today off. Resume with the next session tomorrow.</p></div></div> : <div className="task-list">
                  {visibleTasks.map((task) => {
                    const checked = Boolean(selectedTasks[task.id]);
                    const itemKey = taskItemKey(selectedDay.id, task.id);
                    return <TaskCard key={task.id} task={task} checked={checked} expanded={expandedTaskId === itemKey} onToggle={() => toggleTask(selectedDay.id, task.id)} onExpand={() => setExpandedTaskId((previous) => previous === itemKey ? null : itemKey)} />;
                  })}
                </div>}
                {!selectedDay.rest && movedOut[selectedDay.id] ? <div className="reschedule-note">Unfinished tasks moved to {formatLongDate(schedule.find((day) => day.id === movedOut[selectedDay.id])?.date || selectedDay.date)}. <button onClick={() => updateProgress((previous) => { const rescheduled = { ...(previous.rescheduled || {}) }; delete rescheduled[selectedDay.id]; return { ...previous, rescheduled }; })}>Undo move</button></div> : null}
                {!selectedDay.rest && !movedOut[selectedDay.id] && !visibleTasks.every((task) => selectedTasks[task.id]) ? <button className="reschedule-button" onClick={() => rescheduleUnfinished(selectedDay)}>↪ Move unfinished tasks to the next study day</button> : null}
                {movedTaskRows.length ? <div className="makeup-panel"><span className="eyebrow">CATCH-UP TASKS</span><p>Carried over from earlier study days. Check them off here when finished.</p><div className="task-list">{movedTaskRows.map(({ task, sourceDay }) => { const itemKey = taskItemKey(sourceDay.id, task.id); return <TaskCard key={itemKey} task={task} checked={Boolean(progress.tasks[sourceDay.id]?.[task.id])} expanded={expandedTaskId === itemKey} onToggle={() => toggleTask(sourceDay.id, task.id)} onExpand={() => setExpandedTaskId((previous) => previous === itemKey ? null : itemKey)} />; })}</div></div> : null}
                {movedSources.filter((sourceDay) => progress.tasks[sourceDay.id]?.core).map((sourceDay) => <div className="quiz-unlock" key={`makeup-quiz-${sourceDay.id}`}><div><span className="quiz-unlock-icon">✓</span><span><strong>Core task complete · {sourceDay.title}</strong><small>{progress.quizzes[sourceDay.id]?.passed ? `Knowledge check passed · ${progress.quizzes[sourceDay.id].score}/${progress.quizzes[sourceDay.id].total}` : 'Your knowledge check is ready.'}</small></span></div><button className="secondary-button" onClick={() => { setQuizDayId(sourceDay.id); setQuizOpen((open) => quizDayId === sourceDay.id ? !open : true); }}>{quizDayId === sourceDay.id && quizOpen ? 'Hide check' : 'Take knowledge check'} <span>→</span></button></div>)}
                {quizOpen && quizDayId && movedSources.some((sourceDay) => sourceDay.id === quizDayId && progress.tasks[sourceDay.id]?.core) ? (() => { const sourceDay = schedule.find((day) => day.id === quizDayId); return <Quiz key={sourceDay.id} day={sourceDay} quizResult={progress.quizzes[sourceDay.id]} onSave={saveQuiz} />; })() : null}
                {!selectedDay.rest && selectedDay.resourceUrl ? <a className="resource-link" href={selectedDay.resourceUrl} target="_blank" rel="noreferrer"><span className="resource-icon">↗</span><span><small>TASK RESOURCE · {selectedDay.resource}</small><strong>{selectedDay.resourceTitle}</strong></span><span className="external-arrow">↗</span></a> : null}
                {!selectedDay.rest ? <BookReading resource={selectedDay.supplementaryResource} /> : null}
                {!selectedDay.rest && selectedDay.videoUrl ? <a className="video-resource-link" href={selectedDay.videoUrl} target="_blank" rel="noreferrer"><span className="video-resource-icon">▶</span><span><small>VIDEO LESSON · YOUTUBE</small><strong>{selectedDay.videoTitle}</strong><small className="video-task-note">Optional course video support for this task</small></span><span className="external-arrow">↗</span></a> : null}
                {!selectedDay.rest && selectedTasks.core ? <div className="quiz-unlock"><div><span className="quiz-unlock-icon">✓</span><span><strong>Core task complete</strong><small>{progress.quizzes[selectedDay.id]?.passed ? `Knowledge check passed · ${progress.quizzes[selectedDay.id].score}/${progress.quizzes[selectedDay.id].total}` : 'Your knowledge check is ready.'}</small></span></div><button className="secondary-button" onClick={() => setQuizOpen((open) => !open)}>{quizOpen ? 'Hide check' : progress.quizzes[selectedDay.id]?.passed ? 'Review check' : 'Take knowledge check'} <span>→</span></button></div> : null}
                {quizOpen && !quizDayId && selectedDay.quizTopic && selectedTasks.core ? <Quiz key={selectedDay.id} day={selectedDay} quizResult={progress.quizzes[selectedDay.id]} onSave={saveQuiz} /> : null}
              </section>

              <aside className="right-column">
                <section className="progress-panel">
                  <div className="panel-title"><h2>Your progress</h2><span>Week {week.number} of {weeks.length}</span></div>
                  <div className="overall-stat"><strong>{Math.round(completionPercent)}<small>%</small></strong><span>overall completion<br /><small>{completedHours} of {totalHours} planned hours</small></span></div>
                  <ProgressBar value={completionPercent} label="Overall completion" />
                  <div className="panel-divider" />
                  <div className="week-progress-heading"><strong>This week</strong><span>{weekCompletedHours} / 15h</span></div>
                  <ProgressBar value={weekCompletedHours / 15 * 100} label="This week's study hours" />
                  <div className="mini-metric"><span>Activities checked off</span><strong>{weekCompletedTasks} / {weekTaskCount}</strong></div>
                  <div className="mini-metric"><span>Study days complete</span><strong>{completedStudyDays} / 6</strong></div>
                  <div className="mini-metric"><span>Core checks passed</span><strong>{weekPassedQuizCount} / {checkedCoreCount}</strong></div>
                </section>
                <section className="up-next-panel">
                  <span className="eyebrow">UP NEXT</span>
                  {schedule.find((day) => day.date > selectedDay.date && !day.rest) ? (() => {
                    const next = schedule.find((day) => day.date > selectedDay.date && !day.rest);
                    return <><strong>{next.title}</strong><p>{next.description}</p><span className="next-date">{formatLongDate(next.date)} · {next.hours} hours</span><button onClick={() => selectDay(next)}>View next session <span>→</span></button></>;
                  })() : <><strong>Plan complete</strong><p>You’ve reached the end of this learning schedule.</p></>}
                </section>
              </aside>
            </div>
            <section className="legend"><span className="legend-label">IMPORTANCE</span><span><i className="legend-dot easy" />Easy</span><span><i className="legend-dot moderate" />Moderate</span><span><i className="legend-dot critical" />Extremely important</span><span className="legend-note">Colour is paired with a text label.</span></section>
          </>
        )}
        <footer className="app-footer">Your check-offs and quiz results save in this browser. <button onClick={() => setView('schedule')}>Browse all {weeks.length} weeks</button></footer>
      </main>
    </div>
  );
}
