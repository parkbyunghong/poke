import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_AUCTIONS,
  INITIAL_COMMUNITY_POSTS,
  INITIAL_DEALS,
  INITIAL_FAVORITE_IDS,
  INITIAL_MY_BIDS,
  INITIAL_USER,
} from '@/data/mockData';
import type {
  AuctionItem,
  CommunityPost,
  DealItem,
  MyBidEntry,
  ShippingAddress,
  UserProfile,
} from '@/types/auction';

const INITIAL_ADDRESSES: ShippingAddress[] = [
  {
    id: 'addr-1',
    label: '우리 집 난실',
    recipient: '김난초',
    phone: '010-1234-5678',
    zipCode: '06236',
    address: '서울특별시 강남구 테헤란로 123',
    detailAddress: '101동 1204호',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: '회사',
    recipient: '김난초',
    phone: '010-1234-5678',
    zipCode: '06611',
    address: '서울특별시 서초구 서초대로 456',
    detailAddress: '8층 802호',
    isDefault: false,
  },
];

interface NotificationPrefs {
  outbidAlert: boolean;
  endingSoonAlert: boolean;
  winningAlert: boolean;
  communityReplyAlert: boolean;
}

interface AuctionContextValue {
  user: UserProfile;
  auctions: AuctionItem[];
  favoriteIds: string[];
  myBids: MyBidEntry[];
  deals: DealItem[];
  posts: CommunityPost[];
  likedPostIds: string[];
  addresses: ShippingAddress[];
  notifications: NotificationPrefs;
  toggleFavorite: (auctionId: string) => void;
  placeBid: (
    auctionId: string,
    increment?: number,
  ) => { ok: boolean; nextAmount?: number; error?: string };
  addCheer: (auctionId: string, message: string) => void;
  setAuctionDemoState: (
    auctionId: string,
    mode: 'ongoing' | 'won' | 'lost' | 'ended',
  ) => void;
  submitDealPayment: (dealId: string, depositorName: string) => boolean;
  updateDealAddress: (dealId: string, addressId: string) => void;
  confirmDealReceipt: (dealId: string) => void;
  addCommunityPost: (input: {
    title: string;
    category: CommunityPost['category'];
    content: string;
    thumbnail?: string;
  }) => string;
  addCommunityComment: (postId: string, content: string) => void;
  toggleLikePost: (postId: string) => void;
  addAddress: (addr: Omit<ShippingAddress, 'id' | 'isDefault'>) => string;
  updateAddress: (id: string, addr: Omit<ShippingAddress, 'id' | 'isDefault'>) => void;
  setDefaultAddress: (id: string) => void;
  removeAddress: (id: string) => void;
  updateNickname: (nickname: string) => void;
  updateNotificationPref: (key: keyof NotificationPrefs, value: boolean) => void;
}

const AuctionContext = createContext<AuctionContextValue | null>(null);

export function AuctionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [auctions, setAuctions] = useState<AuctionItem[]>(INITIAL_AUCTIONS);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(INITIAL_FAVORITE_IDS);
  const [myBids, setMyBids] = useState<MyBidEntry[]>(INITIAL_MY_BIDS);
  const [deals, setDeals] = useState<DealItem[]>(INITIAL_DEALS);
  const [posts, setPosts] = useState<CommunityPost[]>(INITIAL_COMMUNITY_POSTS);
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [addresses, setAddresses] = useState<ShippingAddress[]>(INITIAL_ADDRESSES);
  const [notifications, setNotifications] = useState<NotificationPrefs>({
    outbidAlert: true,
    endingSoonAlert: true,
    winningAlert: true,
    communityReplyAlert: false,
  });

  // 실시간 카운트다운 (1초 주기)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setAuctions((prev) =>
        prev.map((item) => {
          if (item.status !== 'ongoing' || item.remainingSeconds <= 0) return item;
          const nextSec = item.remainingSeconds - 1;
          return {
            ...item,
            remainingSeconds: nextSec,
            status: nextSec === 0 ? 'ended' : 'ongoing',
          };
        }),
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const toggleFavorite = (auctionId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(auctionId) ? prev.filter((id) => id !== auctionId) : [...prev, auctionId],
    );
  };

  const placeBid = (auctionId: string, increment?: number) => {
    const target = auctions.find((a) => a.id === auctionId);
    if (!target || target.status !== 'ongoing') {
      return { ok: false, error: '진행 중인 경매가 아닙니다.' };
    }

    const step = increment ?? target.bidIncrement;
    if (!Number.isFinite(step) || step < 1000) {
      return { ok: false, error: '입찰 단위는 최소 1,000원 이상이어야 합니다.' };
    }

    const nextAmount = target.currentPrice + Math.floor(step);

    setAuctions((prev) =>
      prev.map((item) => {
        if (item.id !== auctionId) return item;
        return {
          ...item,
          currentPrice: nextAmount,
          topBidder: user.nickname,
          bidCount: item.bidCount + 1,
          bids: [
            {
              id: `bid-${Date.now()}`,
              bidder: user.nickname,
              amount: nextAmount,
              timeAgo: '방금',
            },
            ...item.bids.filter((b) => b.bidder !== user.nickname),
          ],
        };
      }),
    );

    setMyBids((prev) => {
      const exists = prev.some((b) => b.auctionId === auctionId);
      if (exists) {
        return prev.map((b) =>
          b.auctionId === auctionId
            ? { ...b, myBidAmount: nextAmount, status: 'leading' as const }
            : b,
        );
      }
      return [{ auctionId, myBidAmount: nextAmount, status: 'leading' }, ...prev];
    });

    return { ok: true, nextAmount };
  };

  const addCheer = (auctionId: string, message: string) => {
    const trimmed = message.trim();
    if (!trimmed) return;
    setAuctions((prev) =>
      prev.map((item) =>
        item.id === auctionId
          ? {
              ...item,
              cheers: [
                ...item.cheers,
                {
                  id: `cheer-${Date.now()}`,
                  author: user.nickname,
                  avatarEmoji: '🌸',
                  message: trimmed,
                  createdAt: '방금',
                },
              ],
            }
          : item,
      ),
    );
  };

  // 시안 확인용: 진행 중 / 낙찰 / 낙찰 실패 / 미참여 종료 상태 전환 헬퍼
  const setAuctionDemoState = (
    auctionId: string,
    mode: 'ongoing' | 'won' | 'lost' | 'ended',
  ) => {
    setAuctions((prev) =>
      prev.map((item) => {
        if (item.id !== auctionId) return item;
        if (mode === 'ongoing') {
          return {
            ...item,
            status: 'ongoing',
            remainingSeconds: 168,
            isWonByMe: false,
          };
        }
        if (mode === 'won') {
          const alreadyTop = item.bids[0]?.bidder === user.nickname;
          return {
            ...item,
            status: 'ended',
            remainingSeconds: 0,
            topBidder: user.nickname,
            isWonByMe: true,
            bids: alreadyTop
              ? item.bids
              : [
                  {
                    id: `demo-won-${Date.now()}`,
                    bidder: user.nickname,
                    amount: item.currentPrice,
                    timeAgo: '방금',
                  },
                  ...item.bids.filter((b) => b.bidder !== user.nickname),
                ],
          };
        }
        if (mode === 'lost') {
          const hasMyBid = item.bids.some((b) => b.bidder === user.nickname);
          return {
            ...item,
            status: 'ended',
            remainingSeconds: 0,
            topBidder: item.topBidder === user.nickname ? '난향' : (item.topBidder ?? '난향'),
            isWonByMe: false,
            bids: hasMyBid
              ? item.bids
              : [
                  ...item.bids,
                  {
                    id: `demo-lost-${Date.now()}`,
                    bidder: user.nickname,
                    amount: Math.max(10000, item.currentPrice - item.bidIncrement),
                    timeAgo: '3분 전',
                  },
                ],
          };
        }
        // mode === 'ended' (미참여 종료)
        return {
          ...item,
          status: 'ended',
          remainingSeconds: 0,
          topBidder: item.topBidder === user.nickname ? '난향' : (item.topBidder ?? '난향'),
          isWonByMe: false,
          bids: item.bids.filter((b) => b.bidder !== user.nickname),
        };
      }),
    );

    if (mode === 'ended') {
      setMyBids((prev) => prev.filter((b) => b.auctionId !== auctionId));
    } else if (mode === 'lost') {
      const targetAuction = auctions.find((a) => a.id === auctionId);
      const losingAmount = targetAuction
        ? Math.max(10000, targetAuction.currentPrice - targetAuction.bidIncrement)
        : 300000;
      setMyBids((prev) => {
        if (prev.some((b) => b.auctionId === auctionId)) {
          return prev.map((b) =>
            b.auctionId === auctionId
              ? { ...b, myBidAmount: losingAmount, status: 'outbid' as const }
              : b,
          );
        }
        return [{ auctionId, myBidAmount: losingAmount, status: 'outbid' }, ...prev];
      });
    }
  };

  const submitDealPayment = (dealId: string, depositorName: string) => {
    const trimmed = depositorName.trim();
    if (!trimmed) return false;
    setDeals((prev) =>
      prev.map((d) =>
        d.id === dealId
          ? {
              ...d,
              depositorName: trimmed,
              status: 'checking_payment' as const,
            }
          : d,
      ),
    );
    return true;
  };

  const updateDealAddress = (dealId: string, addressId: string) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === dealId ? { ...d, shippingAddressId: addressId } : d)),
    );
  };

  const confirmDealReceipt = (dealId: string) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === dealId ? { ...d, purchaseConfirmed: true } : d)),
    );
  };

  const addCommunityPost = (input: {
    title: string;
    category: CommunityPost['category'];
    content: string;
    thumbnail?: string;
  }) => {
    const id = `post-${Date.now()}`;
    const cleanContent = input.content.trim();
    const firstLine = cleanContent.split('\n')[0] ?? cleanContent;
    const newPost: CommunityPost = {
      id,
      title: input.title.trim(),
      author: user.nickname,
      timeAgo: '방금',
      commentCount: 0,
      thumbnail: input.thumbnail || undefined,
      category: input.category,
      excerpt: firstLine.slice(0, 70),
      content: cleanContent,
      likes: 0,
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    return id;
  };

  const addCommunityComment = (postId: string, content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              commentCount: post.commentCount + 1,
              comments: [
                ...post.comments,
                {
                  id: `cm-${Date.now()}`,
                  author: user.nickname,
                  content: trimmed,
                  timeAgo: '방금',
                },
              ],
            }
          : post,
      ),
    );
  };

  const toggleLikePost = (postId: string) => {
    const alreadyLiked = likedPostIds.includes(postId);
    setLikedPostIds((prev) =>
      alreadyLiked ? prev.filter((id) => id !== postId) : [...prev, postId],
    );
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, likes: Math.max(0, post.likes + (alreadyLiked ? -1 : 1)) }
          : post,
      ),
    );
  };

  const addAddress = (addr: Omit<ShippingAddress, 'id' | 'isDefault'>) => {
    const id = `addr-${Date.now()}`;
    setAddresses((prev) => [
      ...prev,
      {
        ...addr,
        id,
        isDefault: prev.length === 0,
      },
    ]);
    return id;
  };

  const updateAddress = (id: string, addr: Omit<ShippingAddress, 'id' | 'isDefault'>) => {
    setAddresses((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...addr } : a)),
    );
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const removeAddress = (id: string) => {
    setAddresses((prev) => {
      const next = prev.filter((a) => a.id !== id);
      if (next.length > 0 && !next.some((a) => a.isDefault)) {
        next[0] = { ...next[0], isDefault: true };
      }
      return next;
    });
  };

  const updateNickname = (nickname: string) => {
    const trimmed = nickname.trim();
    if (!trimmed) return;
    setUser((prev) => ({ ...prev, nickname: trimmed, avatarText: trimmed.slice(0, 1) }));
  };

  const updateNotificationPref = (key: keyof NotificationPrefs, value: boolean) => {
    setNotifications((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <AuctionContext.Provider
      value={{
        user,
        auctions,
        favoriteIds,
        myBids,
        deals,
        posts,
        likedPostIds,
        addresses,
        notifications,
        toggleFavorite,
        placeBid,
        addCheer,
        setAuctionDemoState,
        submitDealPayment,
        updateDealAddress,
        confirmDealReceipt,
        addCommunityPost,
        addCommunityComment,
        toggleLikePost,
        addAddress,
        updateAddress,
        setDefaultAddress,
        removeAddress,
        updateNickname,
        updateNotificationPref,
      }}
    >
      {children}
    </AuctionContext.Provider>
  );
}

export function useAuction() {
  const ctx = useContext(AuctionContext);
  if (!ctx) throw new Error('useAuction must be used within AuctionProvider');
  return ctx;
}
