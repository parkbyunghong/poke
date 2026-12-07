export type AuctionStatus = 'ongoing' | 'ended';
export type AuctionCategory = 'all' | 'event' | 'favorite' | 'ended';

export interface BidRecord {
  id: string;
  bidder: string;
  amount: number;
  timeAgo: string;
}

export interface CheerMessage {
  id: string;
  author: string;
  avatarEmoji: string;
  message: string;
  createdAt: string;
}

export interface AuctionItem {
  id: string;
  lotNumber: string;
  title: string;
  isEvent?: boolean;
  status: AuctionStatus;
  currentPrice: number;
  bidIncrement: number;
  remainingSeconds: number;
  totalDurationSeconds: number;
  topBidder: string | null;
  bidCount: number;
  images: string[];
  accentColor: string;
  description: string;
  bids: BidRecord[];
  cheers: CheerMessage[];
  /** 종료된 경매에서 내가 낙찰자인지 여부 */
  isWonByMe?: boolean;
}

export interface MyBidEntry {
  auctionId: string;
  myBidAmount: number;
  status: 'leading' | 'outbid';
}

export type DealStatus =
  | 'awaiting_payment'
  | 'checking_payment'
  | 'preparing'
  | 'shipping'
  | 'delivered'
  | 'completed';

export interface DealItem {
  id: string;
  auctionId: string;
  lotNumber: string;
  title: string;
  winningPrice: number;
  status: DealStatus;
  thumbnail: string;
  depositorName: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  shippingAddressId?: string;
  courierName?: string;
  trackingNumber?: string;
  deliveredAt?: string;
  purchaseConfirmed?: boolean;
}

export interface CommunityComment {
  id: string;
  author: string;
  content: string;
  timeAgo: string;
}

export interface CommunityPost {
  id: string;
  title: string;
  author: string;
  timeAgo: string;
  commentCount: number;
  thumbnail?: string;
  category: 'general' | 'event' | 'showcase';
  excerpt: string;
  content: string;
  likes: number;
  comments: CommunityComment[];
}

export interface UserProfile {
  nickname: string;
  depositorName: string;
  kakaoConnected: boolean;
  avatarText: string;
  pastParticipationCount: number;
}

export interface ShippingAddress {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  zipCode: string;
  address: string;
  detailAddress: string;
  isDefault: boolean;
}
