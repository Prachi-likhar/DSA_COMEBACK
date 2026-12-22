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
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Revision Cards</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            One clean card per topic — automatically saved offline for bus rides & exam week.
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
      </div>

      <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
        <span className="inline-flex items-center gap-1">
          {isOffline ? <WifiOff className="w-3.5 h-3.5 text-amber-500" /> : <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
          {isOffline ? 'Viewing offline copy' : `Offline ready (${cards.length} cards)`}
        </span>
        {lastSync && <span>Synced {new Date(lastSync).toLocaleDateString()}</span>}
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search topics or ideas..."
          className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map((card) => (
          <button
            key={card.slug}
            onClick={() => navigate(`/cards/${card.slug}`)}
            className="card p-4 text-left hover:border-accent-500 transition-all space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-accent-600 dark:text-accent-400">
                #{card.order} · {card.stage}
              </span>
              <BookOpen className="w-4 h-4 text-slate-400" />
            </div>
            <h3 className="font-extrabold text-base">{card.title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
              {card.revisionCard?.keyIdea}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
