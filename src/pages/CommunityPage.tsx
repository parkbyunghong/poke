import { ChevronRight, Clock, MessageCircle, PenLine, Search, User } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuction } from '@/context/AuctionContext';
import type { CommunityPost } from '@/types/auction';

type CommunityFilter = 'all' | 'showcase' | 'general' | 'event';

const COMMUNITY_TABS: { id: CommunityFilter; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'event', label: '이벤트' },
  { id: 'showcase', label: '풍란자랑' },
  { id: 'general', label: '자유질문' },
];

export const CATEGORY_BADGE_MAP: Record<
  CommunityPost['category'],
  { label: string; badgeClass: string }
> = {
  event: { label: '이벤트', badgeClass: 'bg-rose-500 text-white' },
  showcase: { label: '풍란자랑', badgeClass: 'bg-emerald-400 text-slate-900' },
  general: { label: '자유질문', badgeClass: 'bg-sky-300 text-slate-900' },
};

export function CommunityPage() {
  const navigate = useNavigate();
  const { posts } = useAuction();
  const [activeTab, setActiveTab] = useState<CommunityFilter>('all');
  const [query, setQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchTab = activeTab === 'all' || post.category === activeTab;
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q);
      return matchTab && matchQuery;
    });
  }, [posts, activeTab, query]);

  return (
    <AppLayout sectionLabel="커뮤니티">
      {/* 카테고리 탭 */}
      <div className="theme-card mb-4 grid grid-cols-4 gap-2 p-2">
        {COMMUNITY_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-2xl py-3 text-base sm:text-lg md:text-xl font-arcade transition cursor-pointer ${
              activeTab === tab.id
                ? 'theme-pill-active'
                : 'text-[var(--theme-text-primary)] hover:bg-[var(--theme-surface-subtle)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 검색 바 + 글쓰기 버튼 */}
      <div className="theme-card mb-5 flex flex-wrap sm:flex-nowrap items-center gap-2.5 p-2.5">
        <div className="flex flex-1 min-w-[200px] items-center gap-2 rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-[var(--theme-surface-subtle)] px-3.5 py-2">
          <Search size={18} strokeWidth={2.6} className="text-[var(--theme-text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="커뮤니티 글 검색"
            className="w-full bg-transparent text-sm font-bold text-[var(--theme-text-primary)] focus:outline-none"
          />
        </div>
        <div className="flex w-full sm:w-auto items-center gap-2">
          <button
            type="button"
            className="theme-icon-btn flex-1 sm:flex-none px-4 py-2.5 text-sm font-arcade shrink-0 cursor-pointer"
          >
            검색
          </button>
          <button
            type="button"
            onClick={() => navigate('/community/write')}
            className="theme-cta-btn flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm sm:text-base font-arcade shrink-0 cursor-pointer"
          >
            <PenLine size={17} strokeWidth={2.6} />
            글쓰기
          </button>
        </div>
      </div>

      {/* 게시글 카드 리스트 -> 클릭 시 게시글 상세 페이지로 이동 */}
      {filteredPosts.length === 0 ? (
        <div className="theme-card p-10 text-center">
          <p className="text-base font-arcade text-[var(--theme-text-secondary)]">
            검색 결과가 없습니다.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPosts.map((post) => {
            const cat = CATEGORY_BADGE_MAP[post.category];
            return (
              <article
                key={post.id}
                onClick={() => navigate(`/community/${post.id}`)}
                className="theme-card theme-card-interactive p-4 cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  {post.thumbnail && (
                    <img
                      src={post.thumbnail}
                      alt=""
                      className="h-18 w-20 shrink-0 rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] object-cover shadow-[0_3px_0_var(--theme-surface-border)]"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <span
                      className={`inline-flex items-center rounded-full border-2 border-[var(--theme-surface-border)] px-2 py-0.5 text-[10px] font-arcade leading-none ${cat.badgeClass}`}
                    >
                      {cat.label}
                    </span>
                    <h2 className="mt-1 truncate text-lg font-arcade text-[var(--theme-text-primary)]">
                      {post.title}
                    </h2>
                    <div className="mt-1.5 flex items-center gap-2 text-xs font-extrabold text-[var(--theme-text-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <User size={13} />
                        {post.author}
                      </span>
                      <span>|</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} />
                        {post.timeAgo}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-xl border-2 border-[var(--theme-surface-border)] bg-[var(--theme-surface-subtle)] px-2.5 py-1 text-xs font-arcade text-[var(--theme-text-primary)]">
                      <MessageCircle size={14} />
                      {post.commentCount}
                    </span>
                    <ChevronRight
                      size={19}
                      strokeWidth={2.8}
                      className="text-[var(--theme-text-primary)]"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </AppLayout>
  );
}
