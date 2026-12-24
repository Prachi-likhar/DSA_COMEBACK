import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, RefreshCw, Search, WifiOff, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../api/client.js';
import { saveCardsOffline, getOfflineCards, getLastCardsSync } from '../offline/cardStore.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function CardsPage() {
  const navigate = useNavigate();
  const { isOffline } = useAuth();
  const [cards, setCards] = useState([]);
  const [search, setSearch] = useState('');
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(getLastCardsSync());

  const loadCards = async (forceRefresh = false) => {
    const cached = await getOfflineCards();
    if (cached.length && !forceRefresh) {
      setCards(cached);
    }
    if (navigator.onLine) {
      setSyncing(true);
      try {
        const res = await apiRequest('/topics/cards');
        setCards(res.cards || []);
        await saveCardsOffline(res.cards || [], res.syncedAt);
        setLastSync(res.syncedAt);
      } catch {
        if (!cached.length) setCards([]);
      } finally {
        setSyncing(false);
      }
    }
  };

  useEffect(() => {
    loadCards(false);
  }, []);

  const filtered = cards.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      (c.revisionCard?.keyIdea || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5 font-nunito text-[#2A2118]">
      <header className="flex items-start justify-between gap-3 border-b border-[#E6D5BE] pb-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#C45B33]">
            The DSA Gazette · Archive
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Revision Editions</h1>
          <p className="text-xs font-semibold text-[#6B5340] mt-0.5">
            Two-column newspaper summaries — saved offline automatically for exam week.
          </p>
        </div>
        <button
          onClick={() => loadCards(true)}
          disabled={syncing || isOffline}
          className="btn-secondary text-xs px-3 py-2 shrink-0"
          title="Sync offline cards"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
          Sync
        </button>
      </header>

      <div className="flex items-center justify-between text-xs font-bold text-[#6B5340]">
        <span className="inline-flex items-center gap-1.5">
          {isOffline ? (
            <WifiOff className="w-3.5 h-3.5 text-[#C45B33]" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2D5A3D]" />
          )}
          {isOffline ? 'Viewing offline copy' : `Offline ready (${cards.length} editions)`}
        </span>
        {lastSync && <span>Synced {new Date(lastSync).toLocaleDateString()}</span>}
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-[#8C7560] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search topics or ideas..."
          className="w-full rounded-2xl border border-[#D9C7AE] bg-[#FFFDF9] pl-10 pr-4 py-2.5 text-sm font-medium text-[#2A2118] focus:outline-none focus:ring-2 focus:ring-[#C45B33]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filtered.map((card) => (
          <button
            key={card.slug}
            onClick={() => navigate(`/cards/${card.slug}`)}
            className="bg-[#FFFDF9] border border-[#D9C7AE] rounded-sm p-4 text-left hover:border-[#2A2118] transition-all shadow-sm space-y-2.5"
          >
            <div className="flex items-center justify-between border-b border-[#E6D5BE] pb-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#6B5340]">
              <span>Issue No. {String(card.order).padStart(2, '0')}</span>
              <span className="text-[#C45B33]">{card.stage}</span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-extrabold text-base text-[#2A2118] leading-snug">{card.title}</h3>
              <BookOpen className="w-4 h-4 text-[#9A846E] shrink-0 mt-0.5" />
            </div>
            <p className="text-xs font-medium text-[#6B5340] line-clamp-2 leading-relaxed">
              {card.revisionCard?.keyIdea}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
