import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CardFace } from './components/CardFace';
import {
  BOI_TAM_CARDS,
  BoiTamCard,
  CommunityPost,
  INITIAL_COMMUNITY_POSTS,
  PracticePillar,
} from './data/boiTamData';

const STORAGE_KEY = 'boi-tam-2027-posts-v1';

const PILLARS: { value: PracticePillar; label: string; shortLabel: string }[] = [
  { value: 'Thiền tập', label: '🌿 Thiền tập & Chánh niệm', shortLabel: '🌿 Thiền tập' },
  { value: 'Chữa lành', label: '💧 Chữa lành & Quay về', shortLabel: '💧 Chữa lành' },
  {
    value: 'Sự nghiệp tỉnh thức',
    label: '🧭 Kỹ năng & Sự nghiệp tỉnh thức',
    shortLabel: '🧭 Sự nghiệp tỉnh thức',
  },
  { value: 'Phụng sự', label: '🤝 Phụng sự cộng đồng', shortLabel: '🤝 Phụng sự' },
];

function getPillarBadgeStyle(pillar: string): string {
  switch (pillar) {
    case 'Thiền tập':
      return 'bg-emerald-950/80 text-emerald-300 border-emerald-700/50';
    case 'Chữa lành':
      return 'bg-sky-950/80 text-sky-300 border-sky-700/50';
    case 'Sự nghiệp tỉnh thức':
      return 'bg-amber-950/80 text-amber-300 border-amber-700/50';
    case 'Phụng sự':
      return 'bg-rose-950/80 text-rose-300 border-rose-700/50';
    default:
      return 'bg-slate-800 text-slate-300 border-slate-700';
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'draw' | 'garden'>('draw');
  const [currentCard, setCurrentCard] = useState<BoiTamCard | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [paperVisible, setPaperVisible] = useState(false);

  const [posts, setPosts] = useState<CommunityPost[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_COMMUNITY_POSTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
      // ignore storage errors
    }
  }, [posts]);

  // Form states
  const [authorName, setAuthorName] = useState('HĐ An Nhiên');
  const [courseName, setCourseName] = useState('Khóa K05 · MTT Sài Gòn');
  const [cardFeeling, setCardFeeling] = useState('');
  const [yearReview, setYearReview] = useState('');
  const [intentions2027, setIntentions2027] = useState('');
  const [selectedPillar, setSelectedPillar] = useState<PracticePillar>('Thiền tập');

  // Garden states
  const [activeFilter, setActiveFilter] = useState<'Tất cả' | PracticePillar>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  // Modal & Toast
  const [modalCard, setModalCard] = useState<BoiTamCard | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const drawCard = () => {
    const randomIdx = Math.floor(Math.random() * BOI_TAM_CARDS.length);
    const chosen = BOI_TAM_CARDS[randomIdx];
    setCurrentCard(chosen);
    setIsFlipped(false);
    setPaperVisible(false);

    window.setTimeout(() => {
      setIsFlipped(true);
    }, 120);

    window.setTimeout(() => {
      setPaperVisible(true);
    }, 350);

    showToast(`Bạn vừa gieo được ${chosen.code}. Mời bạn lắng lòng chiêm nghiệm.`);
  };

  const redrawCard = () => {
    if (!currentCard) return;
    setIsFlipped(false);
    window.setTimeout(() => {
      let nextCard = currentCard;
      while (nextCard.id === currentCard.id) {
        nextCard = BOI_TAM_CARDS[Math.floor(Math.random() * BOI_TAM_CARDS.length)];
      }
      setCurrentCard(nextCard);
      setIsFlipped(true);
      showToast(`Đã gieo lại ${nextCard.code}.`);
    }, 450);
  };

  const handleSubmitReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCard) {
      showToast('Mời huynh đệ gieo một quẻ Bói Tâm trước khi gửi chia sẻ nhé!');
      return;
    }

    const author = authorName.trim() || 'Huynh đệ Ẩn danh';
    const course = courseName.trim() || 'Vòng 1 · MTT';

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      author,
      course,
      timestamp: 'Vừa xong',
      cardId: currentCard.id,
      pillar: selectedPillar,
      cardFeeling: cardFeeling.trim(),
      yearReview: yearReview.trim(),
      intentions2027: intentions2027.trim(),
      empathyCount: 1,
      empathizedByMe: true,
      comments: [],
    };

    setPosts((prev) => [newPost, ...prev]);
    setCardFeeling('');
    setYearReview('');
    setIntentions2027('');
    setActiveFilter('Tất cả');
    setActiveTab('garden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Tờ giấy tâm tình của bạn đã được gửi vào Vườn Chia Sẻ Huynh Đệ!');
  };

  const switchTab = (tab: 'draw' | 'garden') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleEmpathy = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        if (post.empathizedByMe) {
          return {
            ...post,
            empathizedByMe: false,
            empathyCount: Math.max(0, post.empathyCount - 1),
          };
        }
        showToast(`Đã gửi niệm đồng cảm & bình an tới ${post.author}.`);
        return {
          ...post,
          empathizedByMe: true,
          empathyCount: post.empathyCount + 1,
        };
      })
    );
  };

  const handleAddComment = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    const text = (commentDrafts[postId] || '').trim();
    if (!text) return;

    const currentUserName = authorName.trim() || 'HĐ An Nhiên';
    const currentUserCourse = (courseName.trim() || 'Khóa K05').split('·')[0].trim();

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: [
            ...post.comments,
            {
              id: `c-${Date.now()}`,
              author: currentUserName,
              course: currentUserCourse,
              text,
              time: 'Vừa xong',
            },
          ],
        };
      })
    );

    setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
    showToast('Đã gửi lời nâng đỡ của bạn tới huynh đệ.');
  };

  const filteredPosts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return posts.filter((post) => {
      const card = BOI_TAM_CARDS.find((c) => c.id === post.cardId) || BOI_TAM_CARDS[0];
      const matchPillar = activeFilter === 'Tất cả' || post.pillar === activeFilter;
      const searchableText = [
        post.author,
        post.course,
        post.cardFeeling,
        post.yearReview,
        post.intentions2027,
        card.lines.join(' '),
        card.code,
      ]
        .join(' ')
        .toLowerCase();
      const matchQuery = !query || searchableText.includes(query);
      return matchPillar && matchQuery;
    });
  }, [posts, activeFilter, searchQuery]);

  const userInitial = authorName.replace(/^HĐ\s+/i, '').charAt(0).toUpperCase() || 'A';
  const shortCourse = courseName.split('·')[0]?.trim() || 'Khóa K05';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Toast Thông báo nhẹ nhàng */}
      <div
        className={`fixed bottom-6 right-6 z-50 transform transition-all duration-500 pointer-events-none max-w-sm ${
          toastMessage ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'
        }`}
      >
        <div className="bg-paper-100 text-slate-900 border border-gold-500/50 rounded-2xl px-5 py-3.5 shadow-2xl flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-jade-800 text-gold-300 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C9.5 6 8 9.5 8 13c0 2.5 1.8 4.5 4 5 2.2-.5 4-2.5 4-5 0-3.5-1.5-7-4-11zm-6.5 7.5C4 11.5 3.5 14 4.5 16c1 2 3.2 3 5.5 2.5-1.5-1.8-2.5-4.5-4.5-9zm13 0c-2 4.5-3 7.2-4.5 9 2.3.5 4.5-.5 5.5-2.5 1-2 .5-4.5-1-6.5z" />
            </svg>
          </div>
          <p className="text-sm font-medium leading-snug text-slate-800">{toastMessage}</p>
        </div>
      </div>

      {/* Modal Phóng to Lá Bài Bói Tâm */}
      {modalCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-night-950/85 backdrop-blur-sm p-4"
          onClick={() => setModalCard(null)}
        >
          <div
            className="relative max-w-sm w-full transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalCard(null)}
              aria-label="Đóng"
              className="absolute -top-11 right-0 text-slate-300 hover:text-gold-400 flex items-center gap-1.5 text-sm py-1.5 px-3 rounded-full bg-night-800/80 border border-slate-700 cursor-pointer"
            >
              <span>Đóng lại</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <div className="w-full h-[490px] rounded-3xl overflow-hidden shadow-2xl border-2 border-gold-400/60">
              <CardFace card={modalCard} />
            </div>
            <div className="mt-3 bg-night-900/95 border border-gold-500/30 rounded-2xl p-3.5 text-center">
              <p className="text-xs text-slate-300 italic">&ldquo;{modalCard.prompt}&rdquo;</p>
            </div>
          </div>
        </div>
      )}

      {/* HEADER & ĐIỀU HƯỚNG */}
      <header className="sticky top-0 z-40 bg-night-900/90 backdrop-blur-md border-b border-gold-500/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-jade-800 to-night-950 border border-gold-500/50 flex items-center justify-center shadow-inner shrink-0 relative">
                <div className="w-6 h-6 rounded-full border border-gold-400/40 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-gold-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-gold-400 font-semibold">
                    Hệ sinh thái Miền Tỉnh Thức
                  </span>
                  <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] rounded-full bg-cinnabar-800/70 text-gold-300 border border-gold-500/30">
                    Tháng 01 · 2027
                  </span>
                </div>
                <h1 className="font-display text-base sm:text-lg font-semibold text-paper-100 tracking-wide">
                  Gieo Quẻ Bói Tâm &amp; Chia Sẻ Hành Trình
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                switchTab('draw');
                showToast('Bạn có thể chỉnh sửa Pháp danh & Khóa học trên Tờ Giấy Tâm Tình.');
              }}
              className="md:hidden flex items-center gap-2 bg-night-800/90 border border-slate-700/80 rounded-full px-3 py-1.5 text-xs text-paper-100 cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-medium truncate max-w-[90px]">
                {authorName.replace('HĐ ', '')}
              </span>
            </button>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3">
            <nav
              className="grid grid-cols-2 sm:flex bg-night-950/90 p-1 rounded-2xl border border-slate-800 w-full md:w-auto"
              role="tablist"
            >
              <button
                type="button"
                onClick={() => switchTab('draw')}
                role="tab"
                aria-selected={activeTab === 'draw'}
                className={`flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  activeTab === 'draw'
                    ? 'bg-gradient-to-r from-jade-800 to-jade-900 text-gold-300 border border-gold-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-paper-100'
                }`}
              >
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
                <span>Gieo Quẻ Bói Tâm</span>
              </button>
              <button
                type="button"
                onClick={() => switchTab('garden')}
                role="tab"
                aria-selected={activeTab === 'garden'}
                className={`flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  activeTab === 'garden'
                    ? 'bg-gradient-to-r from-jade-800 to-jade-900 text-gold-300 border border-gold-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-paper-100'
                }`}
              >
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                <span>Vườn Chia Sẻ</span>
                <span className="px-1.5 py-0.5 text-[11px] rounded-full bg-gold-500/20 text-gold-300 font-semibold">
                  {posts.length}
                </span>
              </button>
            </nav>

            <div className="hidden md:flex items-center gap-2.5 bg-night-800/80 border border-slate-700/80 rounded-2xl px-3.5 py-1.5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 text-night-950 font-serif font-bold text-sm flex items-center justify-center">
                {userInitial}
              </div>
              <div className="text-left leading-tight">
                <p className="text-xs font-semibold text-paper-100">{authorName}</p>
                <p className="text-[11px] text-gold-400/90">{shortCourse} · Vòng 1</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* NỘI DUNG CHÍNH */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {activeTab === 'draw' ? (
          <section className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2.5">
              <p className="text-xs uppercase tracking-[0.22em] text-gold-400/90 font-medium">
                Từ Độc Hành Tới Đồng Hành · Xuân 2027
              </p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-paper-100 leading-snug">
                Lắng Lòng Gieo Một Quẻ Tâm
              </h2>
              <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                Mời huynh đệ dừng lại đôi chút, hít vào ba hơi thở thật sâu và nhẹ nhàng. Khi tâm đã lắng yên, hãy chạm vào bộ bài{' '}
                <span className="text-gold-300 font-medium">Bói Tâm</span> để đón nhận thông điệp đầu năm 2027.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* CỘT TRÁI: TRẢI NGHIỆM BỐC BÀI & LÁ BÀI ĐƯỢC LẬT */}
              <div
                className={`${
                  currentCard ? 'lg:col-span-5' : 'lg:col-span-12'
                } transition-all duration-500 flex flex-col items-center`}
              >
                {!currentCard ? (
                  <div className="w-full max-w-xl flex flex-col items-center py-4 sm:py-6">
                    <div className="relative flex items-center justify-center mb-6">
                      <div className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-gold-500/20 animate-breathe pointer-events-none" />
                      <div className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gold-500/5 blur-2xl pointer-events-none" />

                      <div className="relative h-72 sm:h-80 w-full flex items-center justify-center select-none">
                        {/* Lá 1 */}
                        <button
                          type="button"
                          onClick={drawCard}
                          aria-label="Chọn lá bài số 1"
                          className="card-back-fan group absolute w-40 sm:w-44 h-60 sm:h-64 rounded-2xl shadow-2xl transition-all duration-300 hover:-translate-y-5 hover:z-30 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-400"
                          style={{ transform: 'translateX(-76px) rotate(-14deg)', zIndex: 1 }}
                        >
                          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cinnabar-700 via-cinnabar-800 to-cinnabar-900 border-2 border-gold-500/60 p-2.5 flex flex-col justify-between relative overflow-hidden">
                            <div className="w-full h-full border border-gold-400/35 rounded-xl flex flex-col items-center justify-center relative">
                              <span className="font-display italic text-gold-300/90 text-xl tracking-wider">
                                Bói Tâm
                              </span>
                              <div className="w-7 h-7 rounded-full border border-gold-400/50 flex items-center justify-center mt-2">
                                <div className="w-2 h-2 rounded-full bg-gold-300" />
                              </div>
                            </div>
                          </div>
                        </button>

                        {/* Lá 2 */}
                        <button
                          type="button"
                          onClick={drawCard}
                          aria-label="Chọn lá bài số 2"
                          className="card-back-fan group absolute w-40 sm:w-44 h-60 sm:h-64 rounded-2xl shadow-2xl transition-all duration-300 hover:-translate-y-5 hover:z-30 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-400"
                          style={{ transform: 'translateX(-38px) rotate(-7deg)', zIndex: 2 }}
                        >
                          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cinnabar-700 via-cinnabar-800 to-cinnabar-900 border-2 border-gold-500/60 p-2.5 flex flex-col justify-between relative overflow-hidden">
                            <div className="w-full h-full border border-gold-400/35 rounded-xl flex flex-col items-center justify-center relative">
                              <span className="font-display italic text-gold-300/90 text-xl tracking-wider">
                                Bói Tâm
                              </span>
                              <div className="w-7 h-7 rounded-full border border-gold-400/50 flex items-center justify-center mt-2">
                                <div className="w-2 h-2 rounded-full bg-gold-300" />
                              </div>
                            </div>
                          </div>
                        </button>

                        {/* Lá 3 (Chính giữa nổi bật) */}
                        <button
                          type="button"
                          onClick={drawCard}
                          aria-label="Chọn lá bài chính giữa"
                          className="card-back-fan group absolute w-42 sm:w-48 h-64 sm:h-72 rounded-2xl shadow-card-glow transition-all duration-300 hover:-translate-y-6 hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-400 animate-float"
                          style={{ transform: 'translateX(0px) rotate(0deg)', zIndex: 5 }}
                        >
                          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cinnabar-700 via-cinnabar-800 to-cinnabar-900 border-2 border-gold-400/80 p-3 flex flex-col justify-between relative overflow-hidden">
                            <div className="w-full h-full border border-gold-400/50 rounded-xl flex flex-col items-center justify-center relative px-3">
                              <span className="font-display italic font-bold text-gold-300 text-2xl sm:text-3xl tracking-wide drop-shadow">
                                Bói Tâm
                              </span>
                              <div className="mt-4 w-11 h-11 rounded-full bg-cinnabar-900/60 border border-gold-400/60 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                                <svg
                                  className="w-6 h-6 text-gold-300"
                                  viewBox="0 0 24 24"
                                  fill="currentColor"
                                >
                                  <path d="M12 3c-1.8 3.2-3 5.8-3 8.2 0 1.8 1.3 3.3 3 3.8 1.7-.5 3-2 3-3.8 0-2.4-1.2-5-3-8.2zm-5 6.5c-1.1 1.5-1.5 3.4-.8 5 .7 1.5 2.4 2.3 4.1 1.9-1.1-1.3-1.9-3.4-3.3-6.9zm10 0c-1.4 3.5-2.2 5.6-3.3 6.9 1.7.4 3.4-.4 4.1-1.9.7-1.6.3-3.5-.8-5zM6 19.5h12a1 1 0 010 2H6a1 1 0 010-2z" />
                                </svg>
                              </div>
                              <span className="mt-3 text-[11px] text-gold-300/85 group-hover:text-gold-300">
                                Chạm để mở quẻ
                              </span>
                            </div>
                          </div>
                        </button>

                        {/* Lá 4 */}
                        <button
                          type="button"
                          onClick={drawCard}
                          aria-label="Chọn lá bài số 4"
                          className="card-back-fan group absolute w-40 sm:w-44 h-60 sm:h-64 rounded-2xl shadow-2xl transition-all duration-300 hover:-translate-y-5 hover:z-30 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-400"
                          style={{ transform: 'translateX(38px) rotate(7deg)', zIndex: 2 }}
                        >
                          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cinnabar-700 via-cinnabar-800 to-cinnabar-900 border-2 border-gold-500/60 p-2.5 flex flex-col justify-between relative overflow-hidden">
                            <div className="w-full h-full border border-gold-400/35 rounded-xl flex flex-col items-center justify-center relative">
                              <span className="font-display italic text-gold-300/90 text-xl tracking-wider">
                                Bói Tâm
                              </span>
                              <div className="w-7 h-7 rounded-full border border-gold-400/50 flex items-center justify-center mt-2">
                                <div className="w-2 h-2 rounded-full bg-gold-300" />
                              </div>
                            </div>
                          </div>
                        </button>

                        {/* Lá 5 */}
                        <button
                          type="button"
                          onClick={drawCard}
                          aria-label="Chọn lá bài số 5"
                          className="card-back-fan group absolute w-40 sm:w-44 h-60 sm:h-64 rounded-2xl shadow-2xl transition-all duration-300 hover:-translate-y-5 hover:z-30 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-400"
                          style={{ transform: 'translateX(76px) rotate(14deg)', zIndex: 1 }}
                        >
                          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cinnabar-700 via-cinnabar-800 to-cinnabar-900 border-2 border-gold-500/60 p-2.5 flex flex-col justify-between relative overflow-hidden">
                            <div className="w-full h-full border border-gold-400/35 rounded-xl flex flex-col items-center justify-center relative">
                              <span className="font-display italic text-gold-300/90 text-xl tracking-wider">
                                Bói Tâm
                              </span>
                              <div className="w-7 h-7 rounded-full border border-gold-400/50 flex items-center justify-center mt-2">
                                <div className="w-2 h-2 rounded-full bg-gold-300" />
                              </div>
                            </div>
                          </div>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-3 mt-2">
                      <button
                        type="button"
                        onClick={drawCard}
                        className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 text-night-950 font-semibold text-sm sm:text-base shadow-lg shadow-gold-500/25 hover:shadow-gold-400/40 hover:scale-[1.02] active:scale-[0.99] transition-all cursor-pointer"
                      >
                        <svg
                          className="w-5 h-5 text-night-900"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                          />
                        </svg>
                        <span>Chạm để gieo quẻ Bói Tâm 2027</span>
                      </button>
                      <span className="text-xs text-slate-400">
                        Hoặc chạm trực tiếp vào một lá bài bất kỳ phía trên
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="w-full flex flex-col items-center">
                    <div className="w-full max-w-[340px] sm:max-w-[360px] perspective-1000">
                      <div
                        className={`relative w-full h-[500px] sm:h-[530px] preserve-3d ${
                          isFlipped ? 'is-flipped' : ''
                        }`}
                      >
                        {/* Mặt sau */}
                        <div className="absolute inset-0 backface-hidden rounded-3xl bg-gradient-to-br from-cinnabar-700 via-cinnabar-800 to-cinnabar-900 border-2 border-gold-400/80 p-4 shadow-2xl">
                          <div className="w-full h-full border border-gold-400/50 rounded-2xl flex flex-col items-center justify-center">
                            <span className="font-display italic font-bold text-gold-300 text-3xl">
                              Bói Tâm
                            </span>
                          </div>
                        </div>

                        {/* Mặt trước lá bài Bói Tâm */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl overflow-hidden shadow-card-glow border border-gold-500/40 bg-paper-100 flex flex-col">
                          <CardFace card={currentCard} />
                        </div>
                      </div>
                    </div>

                    <div className="w-full max-w-[360px] mt-4 bg-night-800/75 border border-gold-500/25 rounded-2xl p-4 text-center space-y-3">
                      <div>
                        <span className="text-[11px] uppercase tracking-widest text-gold-400 font-semibold">
                          Gợi mở chiêm nghiệm
                        </span>
                        <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed italic">
                          &ldquo;{currentCard.prompt}&rdquo;
                        </p>
                      </div>
                      <div className="pt-2 border-t border-slate-700/70 flex items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={redrawCard}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-gold-300 bg-night-900/90 hover:bg-night-900 border border-slate-700 transition-colors cursor-pointer"
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                            />
                          </svg>
                          <span>Gieo lại quẻ khác</span>
                        </button>
                        <a
                          href="#reflection-paper"
                          className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-night-950 bg-gold-400 hover:bg-gold-300 transition-colors"
                        >
                          <span>Viết Tờ Giấy Tâm Tình</span>
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* CỘT PHẢI: TỜ GIẤY CHIA SẺ */}
              {currentCard && (
                <div
                  className={`lg:col-span-7 transition-all duration-700 ${
                    paperVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  <div
                    id="reflection-paper"
                    className="do-paper text-slate-800 rounded-3xl shadow-paper-sheet p-5 sm:p-8 relative overflow-hidden"
                  >
                    <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-cinnabar-700 via-gold-500 to-jade-800" />

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 border-b border-paper-300">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cinnabar-700/10 text-cinnabar-800 border border-cinnabar-700/20">
                            Tờ Giấy Tâm Tình · Xuân 2027
                          </span>
                          <span className="text-xs font-serif italic text-gold-700 font-semibold">
                            {currentCard.code}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1.5">
                          Gói Ghém Năm Cũ &amp; Gieo Mầm 2027
                        </h3>
                      </div>
                      <div className="text-left sm:text-right text-xs text-slate-500">
                        <p>Tháng 01 năm 2027</p>
                        <p className="font-serif italic text-slate-600">Miền Tỉnh Thức</p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmitReflection} className="mt-6 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-paper-200/60 p-4 rounded-2xl border border-paper-300/80">
                        <div>
                          <label
                            htmlFor="input-name"
                            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                          >
                            Pháp danh / Họ tên huynh đệ
                          </label>
                          <input
                            id="input-name"
                            type="text"
                            required
                            value={authorName}
                            onChange={(e) => setAuthorName(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-paper-300 text-slate-900 text-sm font-medium focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                            placeholder="Nhập pháp danh hoặc tên của bạn..."
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="input-course"
                            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                          >
                            Khóa đào luyện / Nhóm
                          </label>
                          <input
                            id="input-course"
                            type="text"
                            required
                            value={courseName}
                            onChange={(e) => setCourseName(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 border border-paper-300 text-slate-900 text-sm font-medium focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                            placeholder="Ví dụ: Khóa K04, Tình nguyện viên..."
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="input-card-feeling"
                          className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5"
                        >
                          <span className="w-5 h-5 rounded-full bg-cinnabar-700 text-paper-50 text-xs flex items-center justify-center font-serif">
                            1
                          </span>
                          <span>Cảm nhận khi nhận được quẻ Bói Tâm</span>
                        </label>
                        <p className="text-xs text-slate-500 mb-2 italic">
                          Thông điệp từ bốn câu thơ trên lá bài chạm đến điều gì trong lòng bạn lúc này?
                        </p>
                        <textarea
                          id="input-card-feeling"
                          rows={3}
                          required
                          value={cardFeeling}
                          onChange={(e) => setCardFeeling(e.target.value)}
                          className="w-full px-4 py-3 rounded-2xl bg-white/90 border border-paper-300 text-slate-800 text-sm leading-relaxed focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                          placeholder="Khi đọc câu thơ trên lá bài, mình chợt nhận ra..."
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="input-year-review"
                          className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5"
                        >
                          <span className="w-5 h-5 rounded-full bg-gold-600 text-paper-50 text-xs flex items-center justify-center font-serif">
                            2
                          </span>
                          <span>Nhìn lại hành trình cuối năm 2026</span>
                        </label>
                        <p className="text-xs text-slate-500 mb-2 italic">
                          Một hạt giống biết ơn, một thử thách đã đi qua hoặc bài học sâu sắc nhất bạn gói ghém từ năm 2026...
                        </p>
                        <textarea
                          id="input-year-review"
                          rows={3}
                          required
                          value={yearReview}
                          onChange={(e) => setYearReview(e.target.value)}
                          className="w-full px-4 py-3 rounded-2xl bg-white/90 border border-paper-300 text-slate-800 text-sm leading-relaxed focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                          placeholder="Năm 2026 khép lại với nhiều chuyển biến, điều mình biết ơn nhất là..."
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="input-intentions-2027"
                          className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5"
                        >
                          <span className="w-5 h-5 rounded-full bg-jade-800 text-paper-50 text-xs flex items-center justify-center font-serif">
                            3
                          </span>
                          <span>Dự định thực tập cho năm 2027</span>
                        </label>
                        <p className="text-xs text-slate-500 mb-2 italic">
                          Hạt giống chánh niệm, định hướng công việc hay phụng sự cộng đồng nào bạn muốn nuôi dưỡng trong năm 2027?
                        </p>
                        <textarea
                          id="input-intentions-2027"
                          rows={3}
                          required
                          value={intentions2027}
                          onChange={(e) => setIntentions2027(e.target.value)}
                          className="w-full px-4 py-3 rounded-2xl bg-white/90 border border-paper-300 text-slate-800 text-sm leading-relaxed focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                          placeholder="Trong năm 2027, mình nguyện thực tập... và mong được đồng hành cùng huynh đệ trong..."
                        />
                      </div>

                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                          Trục thực tập chính trong năm 2027 của bạn
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {PILLARS.map((p) => (
                            <label key={p.value} className="cursor-pointer">
                              <input
                                type="radio"
                                name="pillar"
                                value={p.value}
                                checked={selectedPillar === p.value}
                                onChange={() => setSelectedPillar(p.value)}
                                className="peer sr-only"
                              />
                              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-white border border-paper-300 text-slate-700 peer-checked:bg-jade-800 peer-checked:text-gold-300 peer-checked:border-jade-800 transition-all">
                                <span>{p.label}</span>
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-paper-300">
                        <p className="text-xs text-slate-500">
                          Chia sẻ sẽ được đăng lên{' '}
                          <strong className="text-slate-700">Vườn Chia Sẻ Huynh Đệ</strong> (không thuật toán xếp hạng, giữ nhịp chậm bình an).
                        </p>
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-cinnabar-700 to-cinnabar-800 hover:from-cinnabar-800 hover:to-cinnabar-900 text-paper-50 font-semibold text-sm shadow-lg shadow-cinnabar-900/25 transition-all cursor-pointer shrink-0"
                        >
                          <span>Gửi lên Vườn Chia Sẻ</span>
                          <svg
                            className="w-4 h-4 text-gold-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </section>
        ) : (
          <section className="space-y-6">
            <div className="bg-night-800/70 border border-gold-500/25 rounded-3xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs text-gold-400 font-medium uppercase tracking-widest">
                  <span>Không gian lắng nghe sâu · Vòng 1</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-paper-100">
                  Vườn Chia Sẻ Hành Trình 2027
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Nơi các huynh đệ cùng đọc quẻ Bói Tâm đầu năm của nhau, gửi một niệm đồng cảm bình an và để lại đôi lời nâng đỡ chân thành cho chặng đường 2027 phía trước.
                </p>
              </div>
              <button
                type="button"
                onClick={() => switchTab('draw')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gold-500 hover:bg-gold-400 text-night-950 font-semibold text-sm shadow-md transition-all shrink-0 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                <span>Gieo quẻ &amp; Viết chia sẻ của bạn</span>
              </button>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-night-900/80 p-3.5 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
                <button
                  type="button"
                  onClick={() => setActiveFilter('Tất cả')}
                  className={`px-3.5 py-2 rounded-xl text-xs whitespace-nowrap transition-all cursor-pointer ${
                    activeFilter === 'Tất cả'
                      ? 'font-semibold bg-gold-500/20 text-gold-300 border border-gold-500/40'
                      : 'font-medium text-slate-400 hover:text-paper-100 hover:bg-night-800 border border-transparent'
                  }`}
                >
                  Tất cả chia sẻ
                </button>
                {PILLARS.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setActiveFilter(p.value)}
                    className={`px-3.5 py-2 rounded-xl text-xs whitespace-nowrap transition-all cursor-pointer ${
                      activeFilter === p.value
                        ? 'font-semibold bg-gold-500/20 text-gold-300 border border-gold-500/40'
                        : 'font-medium text-slate-400 hover:text-paper-100 hover:bg-night-800 border border-transparent'
                    }`}
                  >
                    {p.shortLabel}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <svg
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm theo tên huynh đệ, câu thơ, từ khóa..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-night-950 border border-slate-700/80 text-xs sm:text-sm text-paper-100 placeholder-slate-500 focus:outline-none focus:border-gold-500/60"
                />
              </div>
            </div>

            <div className="space-y-6">
              {filteredPosts.length === 0 ? (
                <div className="bg-night-800/50 border border-slate-800 rounded-3xl p-10 text-center space-y-3">
                  <p className="font-display text-lg text-paper-100">
                    Chưa tìm thấy chia sẻ phù hợp
                  </p>
                  <p className="text-sm text-slate-400">
                    Thử thay đổi từ khóa tìm kiếm hoặc chọn bộ lọc &ldquo;Tất cả chia sẻ&rdquo; bạn nhé.
                  </p>
                </div>
              ) : (
                filteredPosts.map((post) => {
                  const card =
                    BOI_TAM_CARDS.find((c) => c.id === post.cardId) || BOI_TAM_CARDS[0];
                  const avatarLetter = post.author
                    .replace(/^HĐ\s+/i, '')
                    .charAt(0)
                    .toUpperCase();

                  return (
                    <article
                      key={post.id}
                      className="bg-night-800/75 border border-slate-700/75 hover:border-gold-500/35 rounded-3xl p-5 sm:p-7 transition-all shadow-xl"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-slate-700/60">
                        <div className="flex items-center gap-3.5">
                          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-jade-800 to-night-950 border border-gold-500/40 flex items-center justify-center font-serif font-bold text-lg text-gold-300 shrink-0">
                            {avatarLetter}
                          </div>
                          <div>
                            <h3 className="font-semibold text-base sm:text-lg text-paper-100">
                              {post.author}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-0.5">
                              <span>{post.course}</span>
                              <span>•</span>
                              <span>{post.timestamp}</span>
                            </div>
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getPillarBadgeStyle(
                            post.pillar
                          )}`}
                        >
                          {post.pillar}
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                        <div className="md:col-span-4 lg:col-span-3">
                          <button
                            type="button"
                            onClick={() => setModalCard(card)}
                            className={`w-full text-left group rounded-2xl overflow-hidden border border-gold-500/35 bg-gradient-to-b ${card.themeBg} p-3.5 shadow-md hover:shadow-gold-500/20 hover:-translate-y-0.5 transition-all cursor-pointer relative`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span
                                className={`text-[10px] font-semibold uppercase tracking-wider ${
                                  card.darkCard ? 'text-gold-300' : 'text-cinnabar-800'
                                }`}
                              >
                                Bói Tâm 2027
                              </span>
                              <span
                                className={`text-[10px] px-1.5 py-0.5 rounded bg-black/10 ${
                                  card.darkCard ? 'text-paper-100' : 'text-slate-700'
                                } group-hover:bg-gold-500 group-hover:text-night-950 transition-colors`}
                              >
                                Phóng to
                              </span>
                            </div>
                            <div
                              className={`font-serif text-sm sm:text-[15px] font-semibold leading-snug space-y-1 ${
                                card.darkCard ? 'text-paper-100' : 'text-slate-800'
                              }`}
                            >
                              {card.lines.map((l) => (
                                <p key={l}>{l}</p>
                              ))}
                            </div>
                            <div
                              className={`mt-2.5 pt-2 border-t ${
                                card.darkCard
                                  ? 'border-white/15 text-gold-300/80'
                                  : 'border-slate-800/10 text-slate-600'
                              } flex items-center justify-between text-[11px]`}
                            >
                              <span className="font-serif italic">Miền Tỉnh Thức</span>
                              <span>{card.code.split('·')[0].trim()}</span>
                            </div>
                          </button>
                        </div>

                        <div className="md:col-span-8 lg:col-span-9 space-y-4">
                          <div className="bg-night-900/65 rounded-2xl p-4 border border-slate-800/90">
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-400 mb-1.5 flex items-center gap-1.5">
                              <span>✦ Cảm nhận khi nhận quẻ Bói Tâm</span>
                            </h4>
                            <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                              {post.cardFeeling}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-night-900/50 rounded-2xl p-4 border border-slate-800/80">
                              <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300/90 mb-1.5">
                                🍂 Gói ghém cuối năm 2026
                              </h4>
                              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                                {post.yearReview}
                              </p>
                            </div>
                            <div className="bg-jade-900/35 rounded-2xl p-4 border border-jade-800/60">
                              <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-300/90 mb-1.5">
                                🌱 Dự định thực tập 2027
                              </h4>
                              <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                                {post.intentions2027}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => toggleEmpathy(post.id)}
                          className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                            post.empathizedByMe
                              ? 'bg-gold-500/20 text-gold-300 border border-gold-400/60 shadow-sm'
                              : 'bg-night-900/80 text-slate-300 hover:text-gold-300 border border-slate-700 hover:border-gold-500/40'
                          }`}
                        >
                          <svg
                            className={`w-4 h-4 ${
                              post.empathizedByMe ? 'text-gold-400' : 'text-slate-400'
                            }`}
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M12 2C9.5 6 8 9.5 8 13c0 2.5 1.8 4.5 4 5 2.2-.5 4-2.5 4-5 0-3.5-1.5-7-4-11zm-6.5 7.5C4 11.5 3.5 14 4.5 16c1 2 3.2 3 5.5 2.5-1.5-1.8-2.5-4.5-4.5-9zm13 0c-2 4.5-3 7.2-4.5 9 2.3.5 4.5-.5 5.5-2.5 1-2 .5-4.5-1-6.5z" />
                          </svg>
                          <span>Đồng cảm · Gửi bình an</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                              post.empathizedByMe
                                ? 'bg-gold-400 text-night-950'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            {post.empathyCount}
                          </span>
                        </button>

                        <span className="text-xs text-slate-400">
                          {post.comments.length} lời chia sẻ nâng đỡ bên dưới
                        </span>
                      </div>

                      <div className="mt-4 bg-night-900/60 rounded-2xl p-4 border border-slate-800/80 space-y-3.5">
                        {post.comments.length > 0 && (
                          <div className="space-y-3">
                            {post.comments.map((c) => (
                              <div key={c.id} className="flex items-start gap-2.5 text-xs sm:text-sm">
                                <div className="w-7 h-7 rounded-full bg-jade-800/90 border border-gold-500/30 text-gold-300 font-serif font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                                  {c.author.replace(/^HĐ\s+/i, '').charAt(0).toUpperCase()}
                                </div>
                                <div className="flex-1 bg-night-800/90 rounded-2xl px-3.5 py-2.5 border border-slate-700/60">
                                  <div className="flex items-center justify-between gap-2 mb-1">
                                    <span className="font-semibold text-paper-100 text-xs">
                                      {c.author}{' '}
                                      <span className="font-normal text-slate-400">
                                        · {c.course}
                                      </span>
                                    </span>
                                    <span className="text-[11px] text-slate-500">{c.time}</span>
                                  </div>
                                  <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
                                    {c.text}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <form
                          onSubmit={(e) => handleAddComment(e, post.id)}
                          className="flex items-center gap-2 pt-1"
                        >
                          <input
                            type="text"
                            required
                            value={commentDrafts[post.id] || ''}
                            onChange={(e) =>
                              setCommentDrafts((prev) => ({
                                ...prev,
                                [post.id]: e.target.value,
                              }))
                            }
                            placeholder={`Viết đôi lời lắng nghe, đồng hành cùng ${post.author}...`}
                            className="flex-1 px-4 py-2.5 rounded-xl bg-night-950 border border-slate-700/80 text-xs sm:text-sm text-paper-100 placeholder-slate-500 focus:outline-none focus:border-gold-500/60"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2.5 rounded-xl bg-jade-800 hover:bg-jade-900 text-gold-300 border border-gold-500/35 text-xs sm:text-sm font-semibold transition-colors shrink-0 cursor-pointer"
                          >
                            Gửi lời chúc
                          </button>
                        </form>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER NHẸ NHÀNG */}
      <footer className="border-t border-slate-800/80 bg-night-950/80 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p className="font-serif italic text-sm text-gold-300/85">
            &ldquo;Hiểu mình → Định vị mình → Kết nối đúng người → Phát triển năng lực → Phụng sự xã hội&rdquo;
          </p>
          <p>Hệ sinh thái Đồng hành Miền Tỉnh Thức · MVP Tháng 1/2027</p>
        </div>
      </footer>
    </div>
  );
}
