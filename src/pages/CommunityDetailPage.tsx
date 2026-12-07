import { Clock, Heart, MessageCircle, Send, User } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuction } from '@/context/AuctionContext';
import { CATEGORY_BADGE_MAP } from '@/pages/CommunityPage';

export function CommunityDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, likedPostIds, addCommunityComment, toggleLikePost } = useAuction();
  const [commentInput, setCommentInput] = useState('');

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <AppLayout sectionLabel="커뮤니티" showBackButton>
        <div className="theme-card mx-auto max-w-[680px] p-10 text-center">
          <p className="text-lg font-arcade text-[var(--theme-text-secondary)]">
            게시글을 찾을 수 없습니다.
          </p>
          <button
            type="button"
            onClick={() => navigate('/community')}
            className="theme-cta-btn mt-4 px-6 py-3 text-base font-arcade cursor-pointer"
          >
            목록으로 돌아가기
          </button>
        </div>
      </AppLayout>
    );
  }

  const cat = CATEGORY_BADGE_MAP[post.category];
  const isLiked = likedPostIds.includes(post.id);

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addCommunityComment(post.id, commentInput);
    setCommentInput('');
  };

  return (
    <AppLayout sectionLabel="커뮤니티" showBackButton hideBottomNav>
      <div className="mx-auto max-w-[780px] flex flex-col gap-5">
        {/* 본문 카드 */}
        <article className="theme-card p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span
              className={`inline-flex items-center rounded-full border-2 border-[var(--theme-surface-border)] px-3 py-0.5 text-xs font-arcade leading-none ${cat.badgeClass}`}
            >
              {cat.label}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-arcade text-[var(--theme-text-primary)] leading-snug">
            {post.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3 border-b-2 border-dashed border-[var(--theme-surface-border)]/15 pb-4 text-xs sm:text-sm font-extrabold text-[var(--theme-text-muted)]">
            <span className="inline-flex items-center gap-1.5 text-[var(--theme-text-primary)]">
              <User size={15} />
              {post.author}
            </span>
            <span>|</span>
            <span className="inline-flex items-center gap-1">
              <Clock size={14} />
              {post.timeAgo}
            </span>
          </div>

          {post.thumbnail && (
            <div className="mt-5 overflow-hidden rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-slate-100 shadow-[0_5px_0_var(--theme-surface-border)]">
              <img
                src={post.thumbnail}
                alt={post.title}
                className="max-h-[420px] w-full object-cover"
              />
            </div>
          )}

          <p className="mt-5 whitespace-pre-line text-sm sm:text-base font-medium leading-relaxed text-[var(--theme-text-primary)]">
            {post.content}
          </p>

          {/* 좋아요 & 댓글 수 바 */}
          <div className="mt-6 flex items-center justify-between border-t-2 border-dashed border-[var(--theme-surface-border)]/15 pt-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => toggleLikePost(post.id)}
                className={`inline-flex items-center gap-1.5 rounded-2xl border-2 border-[var(--theme-surface-border)] px-4 py-2 text-sm font-arcade transition cursor-pointer ${
                  isLiked
                    ? 'bg-rose-500 text-white shadow-[0_3px_0_var(--theme-surface-border)]'
                    : 'theme-icon-btn'
                }`}
              >
                <Heart
                  size={17}
                  strokeWidth={2.6}
                  className={isLiked ? 'fill-white text-white' : 'text-rose-500'}
                />
                좋아요 {post.likes}
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-[var(--theme-surface-border)] bg-[var(--theme-surface-subtle)] px-4 py-2 text-sm font-arcade text-[var(--theme-text-primary)]">
                <MessageCircle size={17} strokeWidth={2.4} />
                댓글 {post.comments.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/community')}
              className="theme-icon-btn px-4 py-2 text-sm font-arcade cursor-pointer"
            >
              목록
            </button>
          </div>
        </article>

        {/* 댓글 카드 */}
        <section className="theme-card p-5">
          <h2 className="mb-3.5 flex items-center gap-2 text-xl font-arcade text-[var(--theme-text-primary)]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-sky-400 text-white">
              <MessageCircle size={17} strokeWidth={2.6} />
            </span>
            댓글 ({post.comments.length})
          </h2>

          <div className="flex flex-col gap-2.5 mb-4">
            {post.comments.length === 0 ? (
              <p className="py-5 text-center text-sm font-bold text-[var(--theme-text-muted)]">
                첫 번째 댓글을 남겨보세요!
              </p>
            ) : (
              post.comments.map((cm) => (
                <div key={cm.id} className="theme-subtle-box rounded-2xl px-4 py-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="font-arcade text-sm text-[var(--theme-text-primary)]">
                      {cm.author}
                    </span>
                    <span className="text-[var(--theme-text-muted)]">{cm.timeAgo}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[var(--theme-text-primary)]">
                    {cm.content}
                  </p>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleCommentSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder="댓글을 입력해 주세요"
              className="flex-1 rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-white px-4 py-2.5 text-sm font-bold text-[var(--theme-text-primary)] focus:outline-none"
            />
            <button
              type="submit"
              className="theme-cta-btn inline-flex h-11 px-4 shrink-0 items-center justify-center gap-1.5 text-sm font-arcade cursor-pointer"
            >
              <Send size={16} strokeWidth={2.6} />
              등록
            </button>
          </form>
        </section>
      </div>
    </AppLayout>
  );
}
