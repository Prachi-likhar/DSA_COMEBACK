import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Briefcase, CheckCircle2, ExternalLink } from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import SolveFeedbackModal from '../components/SolveFeedbackModal.jsx';
import GoogleReportedBadge from '../components/GoogleReportedBadge.jsx';
import InlineCodeEditor from '../components/InlineCodeEditor.jsx';
import { CompanyLogo } from '../components/CompanyLogos.jsx';
import { triggerRainBloom } from '../utils/rainEvent.js';

export default function CompaniesPage() {
  const navigate = useNavigate();
  const { setStreak } = useAuth();

  const [companies, setCompanies] = useState([]);
  const [selectedId, setSelectedId] = useState('google');
  const [detail, setDetail] = useState(null);
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [activeQ, setActiveQ] = useState(null);
  const [openEditorId, setOpenEditorId] = useState(null);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const loadCompanies = async () => {
    try {
      const res = await apiRequest('/companies');
      setCompanies(res.companies || []);
    } finally {
      setLoadingList(false);
    }
  };

  const loadDetail = async (id) => {
    setLoadingDetail(true);
    try {
      const res = await apiRequest(`/companies/${id}`);
      setDetail(res);
    } finally {
      setLoadingDetail(false);
    }
  };

  useEffect(() => {
    loadCompanies();
  }, []);

  useEffect(() => {
    if (selectedId) loadDetail(selectedId);
  }, [selectedId]);

  const handleSolve = async ({ feeling, usedHints, isRevision }) => {
    const res = await apiRequest(`/questions/${activeQ._id}/attempt`, {
      method: 'POST',
      body: JSON.stringify({ feeling, usedHints, isRevision }),
    });
    if (res.streak) setStreak(res.streak);
    triggerRainBloom({ topicSlug: activeQ.topicSlug, title: activeQ.title });
    await Promise.all([loadCompanies(), loadDetail(selectedId)]);
  };

  const filteredQuestions = (detail?.questions || []).filter((q) =>
    difficultyFilter === 'All' ? true : q.difficulty === difficultyFilter
  );

  const diffBadge = (diff) => {
    if (diff === 'Easy') return 'bg-[#E2EFE4] text-[#285934]';
    if (diff === 'Medium') return 'bg-[#F8ECD3] text-[#8A5A12]';
    return 'bg-[#FAF1ED] text-[#A83B1F]';
  };

  return (
    <div className="space-y-6 font-nunito text-[#2A2118]">
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => navigate('/practice')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6B5340] hover:text-[#2A2118]"
        >
          <ArrowLeft className="w-4 h-4" />
          Question Sorter
        </button>
      </div>

      <header className="space-y-1.5">
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#C45B33]">
          <Briefcase className="w-3.5 h-3.5" />
          Interview Prep Tracks
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2A2118]">
          Top MNCs Practice Hub
        </h1>
        <p className="text-xs sm:text-sm font-semibold text-[#6B5340] max-w-2xl">
          Curated classic interview-style practice lists by topic focus for Google, Microsoft, Meta, Adobe, Amazon, Uber, and Netflix.
          Candidate-reported badges appear only when an admin adds a verified source URL.
        </p>
      </header>

      {/* Company selector cards */}
      {loadingList ? (
        <p className="text-sm font-semibold text-[#6B5340]">Loading tracks...</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {companies.map((c) => {
            const active = c.id === selectedId;
            const pct = c.totalQuestions ? Math.round((c.solvedCount / c.totalQuestions) * 100) : 0;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setDifficultyFilter('All');
                  setSelectedId(c.id);
                }}
                className={`rounded-2xl p-3 text-left border-2 transition-all bg-[#FFFDF9] ${
                  active
                    ? 'border-[#2A2118] shadow-sm'
                    : 'border-[#E6D5BE] hover:border-[#C45B33]/60'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <CompanyLogo id={c.id} className="w-8 h-8 shrink-0" />
                  <div className="font-extrabold text-sm text-[#2A2118]">{c.name}</div>
                </div>
                <div className="text-[11px] font-bold text-[#6B5340] mt-0.5">
                  {c.solvedCount}/{c.totalQuestions} solved
                </div>
                <div className="h-1 rounded-full bg-[#EFE3D0] mt-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: c.accent }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Selected company detail */}
      {detail?.company && (
        <section className="card overflow-hidden">
          <div
            className="px-5 py-4 border-b border-[#E6D5BE] flex flex-wrap items-center justify-between gap-3"
            style={{ borderTop: `4px solid ${detail.company.accent}` }}
          >
            <div className="flex items-start gap-3 max-w-2xl">
              <CompanyLogo id={detail.company.id} className="w-11 h-11 shrink-0" />
              <div className="space-y-1">
                <h2 className="text-xl font-extrabold text-[#2A2118]">
                  {detail.company.name} Focus Track
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-[#6B5340]">
                  {detail.company.focusSummary}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-lg font-extrabold text-[#2A2118]">
                {detail.company.solvedCount}/{detail.company.totalQuestions}
              </div>
              <div className="text-[11px] font-bold text-[#6B5340]">solved</div>
            </div>
          </div>

          <div className="p-5 space-y-4">
            {/* Difficulty filter pills */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
                <button
                  key={diff}
                  onClick={() => setDifficultyFilter(diff)}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold border transition-colors ${
                    difficultyFilter === diff
                      ? 'bg-[#2A2118] border-[#2A2118] text-white'
                      : 'bg-[#F4E7D5] border-[#E0CAAE] text-[#2A2118] hover:bg-[#EAD8C0]'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>

            {loadingDetail ? (
              <p className="text-sm font-semibold text-[#6B5340] py-6">Loading questions...</p>
            ) : (
              <ul className="divide-y divide-[#EFE3D0]">
                {filteredQuestions.map((q) => (
                  <li key={q._id} className="py-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <a
                            href={q.leetcodeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-extrabold text-sm text-[#2A2118] hover:text-[#C45B33] inline-flex items-center gap-1"
                          >
                            {q.solved && (
                              <CheckCircle2 className="w-4 h-4 text-[#2D5A3D] shrink-0" />
                            )}
                            <span>{q.title}</span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                          </a>
                          <GoogleReportedBadge googleReported={q.googleReported} compact />
                        </div>
                        <div className="flex items-center gap-2 flex-wrap text-xs">
                          <span
                            className={`font-extrabold px-2 py-0.5 rounded-full text-[10px] ${diffBadge(
                              q.difficulty
                            )}`}
                          >
                            {q.difficulty}
                          </span>
                          <span className="font-semibold text-[#6B5340]">
                            {q.acceptanceRate}% acceptance
                          </span>
                          <span className="text-[#8C7560] capitalize">
                            {q.topicSlug.replace(/-/g, ' ')}
                          </span>
                          {q.lastAttempt && (
                            <span className="text-[10px] font-bold text-[#2D5A3D]">
                              Last: {q.lastAttempt.feeling}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setOpenEditorId((id) => (id === q._id ? null : q._id))}
                          className="rounded-xl bg-[#252526] hover:bg-[#3A3A3D] text-white text-xs font-bold px-3 py-2"
                        >
                          {openEditorId === q._id ? 'Hide editor' : 'Code'}
                        </button>
                        <button
                          onClick={() => setActiveQ(q)}
                          className="btn-secondary text-xs px-3 py-2"
                        >
                          {q.solved ? 'Log again' : 'Mark solved'}
                        </button>
                      </div>
                    </div>
                    {openEditorId === q._id && (
                      <InlineCodeEditor
                        question={q}
                        onClose={() => setOpenEditorId(null)}
                      />
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <SolveFeedbackModal
        question={activeQ}
        open={Boolean(activeQ)}
        onClose={() => setActiveQ(null)}
        onSubmit={handleSolve}
        allowRevision
      />
    </div>
  );
}
