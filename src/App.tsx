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

const HERO_WATERCOLOR_IMG = '/src/assets/images/watercolor_zen_hero_1797150313985.jpg';
const CARD_BACK_WATERCOLOR_IMG = '/src/assets/images/watercolor_card_back_1797150312607.jpg';
const GARDEN_WATERCOLOR_IMG = '/src/assets/images/watercolor_garden_banner_1797150313218.jpg';

const PILLARS: { value: PracticePillar; label: string }[] = [
  { value: 'Thiền tập', label: 'Thiền tập & Chánh niệm' },
  { value: 'Chữa lành', label: 'Chữa lành & Quay về' },
  { value: 'Sự nghiệp tỉnh thức', label: 'Sự nghiệp tỉnh thức' },
  { value: 'Phụng sự', label: 'Phụng sự cộng đồng' },
];

function CardBackArtwork({ featured = false }: { featured?: boolean }) {
  return (
    <div
      className={`w-full h-full rounded-2xl overflow-hidden relative bg-gradient-to-br from-lotus-50 via-washi-50 to-celadon-50 border ${
        featured ? 'border-lotus-400/50 shadow-card-float' : 'border-washi-300 shadow-watercolor'
      }`}
    >
      <img
        src={CARD_BACK_WATERCOLOR_IMG}
        alt="Mặt sau lá bài Bói Tâm màu nước"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-90"
      />
      <div className="absolute inset-0 bg-washi-50/35" />
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-3 text-center">
        <span
          className={`font-serif italic font-semibold tracking-wide text-ink-900 ${
            featured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
          }`}
        >
          Bói Tâm
        </span>
        {featured && (
          <span className="mt-2 text-xs text-ink-500 font-medium">
            Chạm để mở quẻ
          </span>
        )}
      </div>
    </div>
  );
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

  const [authorName, setAuthorName] = useState('HĐ An Nhiên');
  const [courseName, setCourseName] = useState('Khóa K05 · MTT Sài Gòn');
  const [cardFeeling, setCardFeeling] = useState('');
  const [yearReview, setYearReview] = useState('');
  const [intentions2027, setIntentions2027] = useState('');
  const [selectedPillar, setSelectedPillar] = useState<PracticePillar>('Thiền tập');

  const [activeFilter, setActiveFilter] = useState<'Tất cả' | PracticePillar>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const [modalCard, setModalCard] = useState<BoiTamCard | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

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
    }, 340);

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
    }, 420);
  };

  const handleSubmitReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCard) {
      showToast('Mời huynh đệ gieo một quẻ Bói Tâm trước khi gửi chia sẻ nhé.');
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
    showToast('Tờ giấy tâm tình của bạn đã được gửi vào Vườn Chia Sẻ.');
  };

  const switchTab = (tab: 'draw' | 'garden') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProfileClick = () => {
    if (activeTab !== 'draw') {
      setActiveTab('draw');
    }
    if (!currentCard) {
      drawCard();
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 420);
    showToast('Bạn có thể chỉnh sửa Pháp danh & Khóa học trên Tờ Giấy Tâm Tình.');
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

  return (
    <div className="min-h-screen flex flex-col text-ink-900">
      {/* Toast thông báo nhẹ nhàng */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-50 transform transition-all duration-300 pointer-events-none max-w-sm ${
          toastMessage ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
        }`}
      >
        <div className="bg-washi-50/95 backdrop-blur-md text-ink-900 border border-celadon-200 rounded-2xl px-5 py-3.5 shadow-watercolor flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-celadon-100 text-celadon-700 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C9.5 6 8 9.5 8 13c0 2.5 1.8 4.5 4 5 2.2-.5 4-2.5 4-5 0-3.5-1.5-7-4-11zm-6.5 7.5C4 11.5 3.5 14 4.5 16c1 2 3.2 3 5.5 2.5-1.5-1.8-2.5-4.5-4.5-9zm13 0c-2 4.5-3 7.2-4.5 9 2.3.5 4.5-.5 5.5-2.5 1-2 .5-4.5-1-6.5z" />
            </svg>
          </div>
          <p className="text-sm font-medium leading-snug text-ink-900">{toastMessage}</p>
        </div>
      </div>

      {/* Modal phóng to lá bài Bói Tâm */}
      {modalCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/35 backdrop-blur-sm p-4"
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
              className="absolute -top-12 right-0 text-ink-900 hover:text-celadon-700 flex items-center gap-1.5 text-sm py-2 px-4 rounded-full bg-washi-50/95 border border-washi-300 shadow-sm cursor-pointer whitespace-nowrap"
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
            <div className="w-full h-[490px] rounded-3xl overflow-hidden shadow-card-float border border-washi-300 bg-washi-50">
              <CardFace card={modalCard} />
            </div>
            <div className="mt-3 bg-washi-50/95 border border-washi-300 rounded-2xl p-4 text-center shadow-watercolor">
              <p className="text-xs sm:text-sm text-ink-700 italic leading-relaxed">
                &ldquo;{modalCard.prompt}&rdquo;
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TOP BAR (3 ZONES: Brand — Nav Links — Profile Action) */}
      <header className="sticky top-0 z-40 bg-washi-50/85 backdrop-blur-md border-b border-washi-300/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              switchTab('draw');
            }}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-ink-900 whitespace-nowrap shrink-0"
          >
            Bói Tâm
          </a>

          <nav className="flex items-center gap-6 sm:gap-8" role="tablist">
            <button
              type="button"
              onClick={() => switchTab('draw')}
              role="tab"
              aria-selected={activeTab === 'draw'}
              className={`py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'draw'
                  ? 'border-celadon-600 text-celadon-700'
                  : 'border-transparent text-ink-500 hover:text-ink-900'
              }`}
            >
              Gieo Quẻ Bói Tâm
            </button>
            <button
              type="button"
              onClick={() => switchTab('garden')}
              role="tab"
              aria-selected={activeTab === 'garden'}
              className={`py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'garden'
                  ? 'border-celadon-600 text-celadon-700'
                  : 'border-transparent text-ink-500 hover:text-ink-900'
              }`}
            >
              <span>Vườn Chia Sẻ</span>
              <span className="text-xs text-ink-400 tabular-nums">({posts.length})</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={handleProfileClick}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-full text-xs font-medium text-ink-700 hover:text-ink-900 bg-celadon-50 hover:bg-celadon-100 border border-celadon-200/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {authorName}
          </button>
        </div>
      </header>

      {/* NỘI DUNG CHÍNH */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {activeTab === 'draw' ? (
          <section className="space-y-10">
            {/* Hero thiền vị màu nước nhẹ nhàng */}
            <div className="relative rounded-3xl overflow-hidden border border-washi-300/80 bg-washi-50 shadow-watercolor">
              <img
                src={HERO_WATERCOLOR_IMG}
                alt="Tranh màu nước núi non và hoa sen tĩnh tại"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-washi-50/70 via-washi-50/60 to-washi-50/90" />
              <div className="relative z-10 px-6 py-10 sm:py-14 text-center max-w-2xl mx-auto space-y-3">
                <p className="text-xs tracking-[0.18em] uppercase text-celadon-700 font-medium">
                  Miền Tỉnh Thức · Xuân 2027
                </p>
                <h1
                  className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-ink-900 leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Lắng Lòng Gieo Một Quẻ Tâm
                </h1>
                <p className="text-sm sm:text-base text-ink-700 leading-relaxed max-w-xl mx-auto">
                  Mời huynh đệ dừng lại đôi chút, hít vào ba hơi thở thật sâu và nhẹ nhàng. Khi tâm đã lắng yên, hãy chạm vào bộ bài{' '}
                  <span className="font-medium text-celadon-700">Bói Tâm</span> để đón nhận thông điệp đầu năm 2027.
                </p>
              </div>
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
                    <div className="relative flex items-center justify-center mb-8">
                      <div className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-celadon-200/80 animate-breathe pointer-events-none" />
                      <div className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-celadon-100/45 blur-2xl pointer-events-none" />

                      <div className="relative h-72 sm:h-80 w-full flex items-center justify-center select-none">
                        {/* Lá 1 */}
                        <button
                          type="button"
                          onClick={drawCard}
                          aria-label="Chọn lá bài số 1"
                          className="group absolute w-40 sm:w-44 h-60 sm:h-64 rounded-2xl transition-all duration-300 hover:-translate-y-5 hover:z-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-celadon-600"
                          style={{ transform: 'translateX(-78px) rotate(-14deg)', zIndex: 1 }}
                        >
                          <CardBackArtwork />
                        </button>

                        {/* Lá 2 */}
                        <button
                          type="button"
                          onClick={drawCard}
                          aria-label="Chọn lá bài số 2"
                          className="group absolute w-40 sm:w-44 h-60 sm:h-64 rounded-2xl transition-all duration-300 hover:-translate-y-5 hover:z-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-celadon-600"
                          style={{ transform: 'translateX(-39px) rotate(-7deg)', zIndex: 2 }}
                        >
                          <CardBackArtwork />
                        </button>

                        {/* Lá 3 (Chính giữa nổi bật) */}
                        <button
                          type="button"
                          onClick={drawCard}
                          aria-label="Chọn lá bài chính giữa"
                          className="group absolute w-42 sm:w-48 h-64 sm:h-72 rounded-2xl transition-all duration-300 hover:-translate-y-6 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-celadon-600 animate-float"
                          style={{ transform: 'translateX(0px) rotate(0deg)', zIndex: 5 }}
                        >
                          <CardBackArtwork featured />
                        </button>

                        {/* Lá 4 */}
                        <button
                          type="button"
                          onClick={drawCard}
                          aria-label="Chọn lá bài số 4"
                          className="group absolute w-40 sm:w-44 h-60 sm:h-64 rounded-2xl transition-all duration-300 hover:-translate-y-5 hover:z-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-celadon-600"
                          style={{ transform: 'translateX(39px) rotate(7deg)', zIndex: 2 }}
                        >
                          <CardBackArtwork />
                        </button>

                        {/* Lá 5 */}
                        <button
                          type="button"
                          onClick={drawCard}
                          aria-label="Chọn lá bài số 5"
                          className="group absolute w-40 sm:w-44 h-60 sm:h-64 rounded-2xl transition-all duration-300 hover:-translate-y-5 hover:z-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-celadon-600"
                          style={{ transform: 'translateX(78px) rotate(14deg)', zIndex: 1 }}
                        >
                          <CardBackArtwork />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-3 mt-1">
                      <button
                        type="button"
                        onClick={drawCard}
                        className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-celadon-600 hover:bg-celadon-700 text-white font-medium text-sm sm:text-base shadow-watercolor hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
                      >
                        <span>Chạm để gieo quẻ Bói Tâm 2027</span>
                      </button>
                      <span className="text-xs text-ink-500">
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
                        <div className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden">
                          <CardBackArtwork />
                        </div>

                        {/* Mặt trước lá bài Bói Tâm */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl overflow-hidden shadow-card-float border border-washi-300 bg-washi-50 flex flex-col">
                          <CardFace card={currentCard} />
                        </div>
                      </div>
                    </div>

                    <div className="w-full max-w-[360px] mt-5 bg-washi-50/90 border border-washi-300 rounded-2xl p-5 text-center space-y-4 shadow-watercolor">
                      <div>
                        <span className="text-xs tracking-widest uppercase text-celadon-700 font-medium">
                          Gợi mở chiêm nghiệm
                        </span>
                        <p className="text-sm text-ink-700 mt-1.5 leading-relaxed italic">
                          &ldquo;{currentCard.prompt}&rdquo;
                        </p>
                      </div>
                      <div className="pt-3 border-t border-washi-200 flex items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={redrawCard}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-ink-700 hover:text-ink-900 bg-washi-100 hover:bg-washi-200 border border-washi-300 transition-colors cursor-pointer whitespace-nowrap"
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
                          className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white bg-celadon-600 hover:bg-celadon-700 transition-colors whitespace-nowrap"
                        >
                          <span>Viết Tờ Giấy Tâm Tình</span>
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
                    className="washi-paper text-ink-900 rounded-3xl border border-washi-300 shadow-watercolor p-6 sm:p-8 relative overflow-hidden"
                  >
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-celadon-200 via-lotus-400/70 to-mist-100" />

                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-5 border-b border-washi-200">
                      <div>
                        <p className="text-xs text-ink-500">
                          Tờ Giấy Tâm Tình <span aria-hidden="true">·</span> Xuân 2027{' '}
                          <span aria-hidden="true">·</span>{' '}
                          <span className="text-celadon-700 font-medium">{currentCard.code}</span>
                        </p>
                        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900 mt-1">
                          Gói Ghém Năm Cũ &amp; Gieo Mầm 2027
                        </h2>
                      </div>
                      <p className="text-xs text-ink-500 font-serif italic">
                        Tháng 01 năm 2027 · Miền Tỉnh Thức
                      </p>
                    </div>

                    <form onSubmit={handleSubmitReflection} className="mt-6 space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="input-name"
                            className="block text-xs font-medium text-ink-500 mb-1.5"
                          >
                            Pháp danh / Họ tên huynh đệ
                          </label>
                          <input
                            ref={nameInputRef}
                            id="input-name"
                            type="text"
                            required
                            value={authorName}
                            onChange={(e) => setAuthorName(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-washi-300 text-ink-900 text-sm font-medium focus:outline-none focus:border-celadon-600 focus:ring-2 focus:ring-celadon-600/15"
                            placeholder="Nhập pháp danh hoặc tên của bạn..."
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="input-course"
                            className="block text-xs font-medium text-ink-500 mb-1.5"
                          >
                            Khóa đào luyện / Nhóm
                          </label>
                          <input
                            id="input-course"
                            type="text"
                            required
                            value={courseName}
                            onChange={(e) => setCourseName(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-washi-300 text-ink-900 text-sm font-medium focus:outline-none focus:border-celadon-600 focus:ring-2 focus:ring-celadon-600/15"
                            placeholder="Ví dụ: Khóa K04, Tình nguyện viên..."
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="input-card-feeling"
                          className="block text-sm font-semibold text-ink-900 mb-1"
                        >
                          01. Cảm nhận khi nhận được quẻ Bói Tâm
                        </label>
                        <p className="text-xs text-ink-500 mb-2 italic">
                          Thông điệp từ bốn câu thơ trên lá bài chạm đến điều gì trong lòng bạn lúc này?
                        </p>
                        <textarea
                          id="input-card-feeling"
                          rows={3}
                          required
                          value={cardFeeling}
                          onChange={(e) => setCardFeeling(e.target.value)}
                          className="w-full px-4 py-3 rounded-2xl bg-white/90 border border-washi-300 text-ink-900 text-sm leading-relaxed focus:outline-none focus:border-celadon-600 focus:ring-2 focus:ring-celadon-600/15"
                          placeholder="Khi đọc câu thơ trên lá bài, mình chợt nhận ra..."
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="input-year-review"
                          className="block text-sm font-semibold text-ink-900 mb-1"
                        >
                          02. Nhìn lại hành trình cuối năm 2026
                        </label>
                        <p className="text-xs text-ink-500 mb-2 italic">
                          Một hạt giống biết ơn, một thử thách đã đi qua hoặc bài học sâu sắc nhất bạn gói ghém từ năm 2026...
                        </p>
                        <textarea
                          id="input-year-review"
                          rows={3}
                          required
                          value={yearReview}
                          onChange={(e) => setYearReview(e.target.value)}
                          className="w-full px-4 py-3 rounded-2xl bg-white/90 border border-washi-300 text-ink-900 text-sm leading-relaxed focus:outline-none focus:border-celadon-600 focus:ring-2 focus:ring-celadon-600/15"
                          placeholder="Năm 2026 khép lại với nhiều chuyển biến, điều mình biết ơn nhất là..."
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="input-intentions-2027"
                          className="block text-sm font-semibold text-ink-900 mb-1"
                        >
                          03. Dự định thực tập cho năm 2027
                        </label>
                        <p className="text-xs text-ink-500 mb-2 italic">
                          Hạt giống chánh niệm, định hướng công việc hay phụng sự cộng đồng nào bạn muốn nuôi dưỡng trong năm 2027?
                        </p>
                        <textarea
                          id="input-intentions-2027"
                          rows={3}
                          required
                          value={intentions2027}
                          onChange={(e) => setIntentions2027(e.target.value)}
                          className="w-full px-4 py-3 rounded-2xl bg-white/90 border border-washi-300 text-ink-900 text-sm leading-relaxed focus:outline-none focus:border-celadon-600 focus:ring-2 focus:ring-celadon-600/15"
                          placeholder="Trong năm 2027, mình nguyện thực tập... và mong được đồng hành cùng huynh đệ trong..."
                        />
                      </div>

                      <div>
                        <span className="block text-xs font-medium text-ink-500 mb-2.5">
                          Trục thực tập chính trong năm 2027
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
                              <span className="inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-medium bg-white border border-washi-300 text-ink-700 peer-checked:bg-celadon-600 peer-checked:text-white peer-checked:border-celadon-600 transition-all whitespace-nowrap">
                                {p.label}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-washi-200">
                        <p className="text-xs text-ink-500 leading-relaxed">
                          Chia sẻ sẽ được đăng lên{' '}
                          <strong className="text-ink-700 font-medium">Vườn Chia Sẻ Huynh Đệ</strong>{' '}
                          theo dòng thời gian tĩnh tại.
                        </p>
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-celadon-600 hover:bg-celadon-700 text-white font-medium text-sm shadow-watercolor transition-all cursor-pointer shrink-0 whitespace-nowrap"
                        >
                          <span>Gửi lên Vườn Chia Sẻ</span>
                          <svg
                            className="w-4 h-4"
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
          <section className="space-y-8">
            {/* Banner 2 cột cân bằng với tranh màu nước vườn thiền */}
            <div className="bg-washi-50/90 border border-washi-300 rounded-3xl overflow-hidden shadow-watercolor grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-center space-y-3">
                <p className="text-xs tracking-[0.18em] uppercase text-celadon-700 font-medium">
                  Không gian lắng nghe sâu · Vòng 1
                </p>
                <h1
                  className="font-serif text-3xl sm:text-4xl font-semibold text-ink-900 leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Vườn Chia Sẻ Hành Trình 2027
                </h1>
                <p className="text-sm sm:text-base text-ink-700 leading-relaxed max-w-xl">
                  Nơi các huynh đệ cùng đọc quẻ Bói Tâm đầu năm của nhau, gửi một niệm đồng cảm bình an và để lại đôi lời nâng đỡ chân thành cho chặng đường 2027 phía trước.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => switchTab('draw')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-celadon-600 hover:bg-celadon-700 text-white font-medium text-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Gieo quẻ &amp; Viết chia sẻ của bạn</span>
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-full bg-celadon-50">
                <img
                  src={GARDEN_WATERCOLOR_IMG}
                  alt="Khu vườn thiền màu nước với rặng trúc và hồ sen"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover lg:h-full"
                />
              </div>
            </div>

            {/* Thanh lọc và tìm kiếm */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-washi-50/85 p-3 rounded-2xl border border-washi-300/80">
              <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
                <button
                  type="button"
                  onClick={() => setActiveFilter('Tất cả')}
                  className={`px-3.5 py-2 rounded-xl text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeFilter === 'Tất cả'
                      ? 'font-semibold bg-celadon-600 text-white'
                      : 'font-medium text-ink-700 hover:text-ink-900 hover:bg-washi-200/70'
                  }`}
                >
                  Tất cả chia sẻ
                </button>
                {PILLARS.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setActiveFilter(p.value)}
                    className={`px-3.5 py-2 rounded-xl text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeFilter === p.value
                        ? 'font-semibold bg-celadon-600 text-white'
                        : 'font-medium text-ink-700 hover:text-ink-900 hover:bg-washi-200/70'
                    }`}
                  >
                    {p.value}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <svg
                  className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2"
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
                  placeholder="Tìm theo tên, câu thơ, từ khóa..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/90 border border-washi-300 text-xs sm:text-sm text-ink-900 placeholder-ink-400 focus:outline-none focus:border-celadon-600"
                />
              </div>
            </div>

            {/* Danh sách bài chia sẻ */}
            <div className="space-y-6">
              {filteredPosts.length === 0 ? (
                <div className="bg-washi-50/85 border border-washi-300 rounded-3xl p-10 text-center space-y-2">
                  <p className="font-serif text-xl font-semibold text-ink-900">
                    Chưa tìm thấy chia sẻ phù hợp
                  </p>
                  <p className="text-sm text-ink-500">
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
                      className="bg-washi-50/90 border border-washi-300/90 rounded-3xl p-6 sm:p-8 shadow-watercolor"
                    >
                      {/* Header bài viết — metadata unboxed với dấu chấm ngăn cách */}
                      <div className="flex items-center gap-3.5 pb-5 border-b border-washi-200">
                        <div className="w-11 h-11 rounded-full bg-celadon-100 border border-celadon-200 flex items-center justify-center font-serif font-semibold text-lg text-celadon-700 shrink-0">
                          {avatarLetter}
                        </div>
                        <div className="min-w-0">
                          <h2 className="font-semibold text-base sm:text-lg text-ink-900 truncate">
                            {post.author}
                          </h2>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-500 mt-0.5">
                            <span>{post.course}</span>
                            <span aria-hidden="true">·</span>
                            <span>{post.timestamp}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-celadon-700 font-medium">{post.pillar}</span>
                          </div>
                        </div>
                      </div>

                      {/* Thân bài: Mini-card màu nước (trái) & Nội dung 3 phần (phải) */}
                      <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
                        <div className="md:col-span-4 lg:col-span-3">
                          <button
                            type="button"
                            onClick={() => setModalCard(card)}
                            className={`w-full text-left group rounded-2xl overflow-hidden border border-washi-300 bg-gradient-to-b ${card.themeBg} p-4 shadow-sm hover:shadow-watercolor hover:-translate-y-0.5 transition-all cursor-pointer`}
                          >
                            <div className="flex items-center justify-between mb-3">
                              <span
                                className="text-[11px] font-medium tracking-wider uppercase"
                                style={{ color: card.accentColor }}
                              >
                                Bói Tâm
                              </span>
                              <span className="text-[11px] text-ink-500 group-hover:text-celadon-700 transition-colors">
                                Phóng to
                              </span>
                            </div>
                            <div className="font-serif text-base font-semibold leading-snug space-y-1 text-ink-900">
                              {card.lines.map((l) => (
                                <p key={l}>{l}</p>
                              ))}
                            </div>
                            <div className="mt-3 pt-2.5 border-t border-stone-400/20 flex items-center justify-between text-[11px] text-ink-500">
                              <span className="font-serif italic">Miền Tỉnh Thức</span>
                              <span className="tabular-nums">
                                {card.code.split('·')[0].trim()}
                              </span>
                            </div>
                          </button>
                        </div>

                        <div className="md:col-span-8 lg:col-span-9 space-y-5">
                          <div>
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-celadon-700 mb-1.5">
                              Cảm nhận khi nhận quẻ Bói Tâm
                            </h3>
                            <p className="text-sm sm:text-[15px] text-ink-900 leading-relaxed whitespace-pre-line max-w-prose">
                              {post.cardFeeling}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-washi-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-500 mb-1.5">
                                Gói ghém cuối năm 2026
                              </h3>
                              <p className="text-sm text-ink-700 leading-relaxed whitespace-pre-line">
                                {post.yearReview}
                              </p>
                            </div>
                            <div>
                              <h3 className="text-xs font-semibold uppercase tracking-wider text-celadon-700 mb-1.5">
                                Dự định thực tập 2027
                              </h3>
                              <p className="text-sm text-ink-700 leading-relaxed whitespace-pre-line">
                                {post.intentions2027}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Thanh tương tác */}
                      <div className="mt-6 pt-4 border-t border-washi-200 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => toggleEmpathy(post.id)}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                            post.empathizedByMe
                              ? 'bg-celadon-600 text-white'
                              : 'bg-celadon-50 text-celadon-700 hover:bg-celadon-100 border border-celadon-200/80'
                          }`}
                        >
                          <svg
                            className="w-4 h-4 shrink-0"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 2C9.5 6 8 9.5 8 13c0 2.5 1.8 4.5 4 5 2.2-.5 4-2.5 4-5 0-3.5-1.5-7-4-11zm-6.5 7.5C4 11.5 3.5 14 4.5 16c1 2 3.2 3 5.5 2.5-1.5-1.8-2.5-4.5-4.5-9zm13 0c-2 4.5-3 7.2-4.5 9 2.3.5 4.5-.5 5.5-2.5 1-2 .5-4.5-1-6.5z" />
                          </svg>
                          <span>Đồng cảm · Gửi bình an</span>
                          <span className="tabular-nums font-semibold">
                            ({post.empathyCount})
                          </span>
                        </button>

                        <span className="text-xs text-ink-500 tabular-nums">
                          {post.comments.length} lời chia sẻ nâng đỡ
                        </span>
                      </div>

                      {/* Khu vực bình luận nhẹ nhàng */}
                      <div className="mt-5 pt-4 border-t border-washi-200/70 space-y-3.5">
                        {post.comments.length > 0 && (
                          <div className="space-y-3">
                            {post.comments.map((c) => (
                              <div key={c.id} className="flex items-start gap-3 text-xs sm:text-sm">
                                <div className="w-7 h-7 rounded-full bg-washi-200 text-ink-700 font-serif font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">
                                  {c.author.replace(/^HĐ\s+/i, '').charAt(0).toUpperCase()}
                                </div>
                                <div className="flex-1">
                                  <div className="flex flex-wrap items-center gap-x-2 text-xs mb-0.5">
                                    <span className="font-semibold text-ink-900">{c.author}</span>
                                    <span className="text-ink-400">·</span>
                                    <span className="text-ink-500">{c.course}</span>
                                    <span className="text-ink-400">·</span>
                                    <span className="text-ink-400">{c.time}</span>
                                  </div>
                                  <p className="text-ink-700 leading-relaxed text-xs sm:text-sm">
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
                            className="flex-1 px-4 py-2.5 rounded-full bg-white/90 border border-washi-300 text-xs sm:text-sm text-ink-900 placeholder-ink-400 focus:outline-none focus:border-celadon-600"
                          />
                          <button
                            type="submit"
                            className="px-5 py-2.5 rounded-full bg-celadon-50 hover:bg-celadon-100 text-celadon-700 border border-celadon-200 text-xs sm:text-sm font-medium transition-colors shrink-0 cursor-pointer whitespace-nowrap"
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

      {/* Footer tĩnh tại */}
      <footer className="border-t border-washi-300/80 bg-washi-50/70 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-500">
          <p className="font-serif italic text-sm text-ink-700">
            &ldquo;Hiểu mình → Định vị mình → Kết nối đúng người → Phát triển năng lực → Phụng sự xã hội&rdquo;
          </p>
          <p>Hệ sinh thái Đồng hành Miền Tỉnh Thức · Xuân 2027</p>
        </div>
      </footer>
    </div>
  );
}
