import { ImagePlus, PenLine, X } from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuction } from '@/context/AuctionContext';
import type { CommunityPost } from '@/types/auction';

const CATEGORY_OPTIONS: { id: CommunityPost['category']; label: string }[] = [
  { id: 'showcase', label: '풍란자랑' },
  { id: 'general', label: '자유질문' },
  { id: 'event', label: '이벤트' },
];

const SAMPLE_PHOTOS = [
  '/assets/items/orchid-05.jpg',
  '/assets/items/orchid-06.jpg',
  '/assets/items/orchid-02.jpg',
  '/assets/items/orchid-03.jpg',
];

export function CommunityWritePage() {
  const navigate = useNavigate();
  const { addCommunityPost } = useAuction();
  const [category, setCategory] = useState<CommunityPost['category']>('showcase');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [thumbnail, setThumbnail] = useState<string | undefined>(undefined);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setThumbnail(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const newPostId = addCommunityPost({
      title,
      category,
      content,
      thumbnail,
    });
    navigate(`/community/${newPostId}`, { replace: true });
  };

  return (
    <AppLayout sectionLabel="글쓰기" showBackButton hideBottomNav>
      <div className="mx-auto max-w-[740px]">
        <form onSubmit={handleSubmit} className="theme-card p-5 sm:p-6 flex flex-col gap-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-amber-300 text-slate-900 shadow-[0_3px_0_var(--theme-surface-border)]">
              <PenLine size={20} strokeWidth={2.6} />
            </span>
            <h1 className="text-2xl font-arcade text-[var(--theme-text-primary)]">
              커뮤니티 글쓰기
            </h1>
          </div>

          {/* 카테고리 선택 */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-extrabold text-[var(--theme-text-secondary)]">
              카테고리
            </span>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCategory(opt.id)}
                  className={`rounded-2xl py-2.5 text-sm sm:text-base font-arcade transition cursor-pointer ${
                    category === opt.id ? 'theme-pill-active' : 'theme-icon-btn'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* 제목 */}
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-extrabold text-[var(--theme-text-secondary)]">제목</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="제목을 입력해 주세요"
              required
              className="rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-white px-4 py-3 text-base font-arcade text-[var(--theme-text-primary)] focus:outline-none"
            />
          </label>

          {/* 내용 */}
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-extrabold text-[var(--theme-text-secondary)]">내용</span>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="풍란 사진 자랑, 재배 노하우, 궁금한 점을 자유롭게 적어보세요!"
              rows={7}
              required
              className="rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-white px-4 py-3 text-sm sm:text-base font-medium leading-relaxed text-[var(--theme-text-primary)] focus:outline-none resize-y"
            />
          </label>

          {/* 사진 첨부 */}
          <div className="flex flex-col gap-2.5">
            <span className="text-sm font-extrabold text-[var(--theme-text-secondary)]">
              사진 첨부 (선택)
            </span>

            {thumbnail ? (
              <div className="relative w-44 overflow-hidden rounded-2xl border-[3px] border-[var(--theme-surface-border)] shadow-[0_4px_0_var(--theme-surface-border)]">
                <img src={thumbnail} alt="첨부 미리보기" className="h-36 w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setThumbnail(undefined)}
                  className="theme-icon-btn absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center cursor-pointer"
                  aria-label="사진 삭제"
                >
                  <X size={16} strokeWidth={2.8} />
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <label className="theme-subtle-box flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[var(--theme-surface-border)]/40 py-4 text-sm font-arcade text-[var(--theme-text-secondary)] hover:brightness-98 transition">
                  <ImagePlus size={20} />
                  <span>내 기기에서 사진 선택</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold text-[var(--theme-text-muted)]">
                    샘플 사진 빠른 선택:
                  </span>
                  {SAMPLE_PHOTOS.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setThumbnail(src)}
                      className="h-11 w-11 overflow-hidden rounded-xl border-2 border-[var(--theme-surface-border)] hover:scale-105 transition cursor-pointer"
                      aria-label={`샘플 사진 ${i + 1}`}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 하단 버튼 */}
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="theme-icon-btn px-6 py-3.5 text-base font-arcade cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="theme-cta-btn flex-1 py-3.5 text-lg font-arcade cursor-pointer"
            >
              게시글 등록
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
