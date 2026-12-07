import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuctionProvider } from '@/context/AuctionContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AddressPage } from '@/pages/AddressPage';
import { AuctionDetailPage } from '@/pages/AuctionDetailPage';
import { AuctionListPage } from '@/pages/AuctionListPage';
import { CommunityDetailPage } from '@/pages/CommunityDetailPage';
import { CommunityPage } from '@/pages/CommunityPage';
import { CommunityWritePage } from '@/pages/CommunityWritePage';
import { DealAddressSelectPage } from '@/pages/DealAddressSelectPage';
import { DealDetailPage } from '@/pages/DealDetailPage';
import { DealsListPage } from '@/pages/DealsListPage';
import { MyBidsPage } from '@/pages/MyBidsPage';
import { MyPage } from '@/pages/MyPage';
import { OnboardingPage } from '@/pages/OnboardingPage';
import { ParticipationHistoryPage } from '@/pages/ParticipationHistoryPage';
import { PolicyPage } from '@/pages/PolicyPage';
import { SettingsPage } from '@/pages/SettingsPage';

export function App() {
  return (
    <ThemeProvider>
      <AuctionProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/auctions" replace />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/auctions" element={<AuctionListPage />} />
            <Route path="/auctions/:id" element={<AuctionDetailPage />} />
            <Route path="/my-bids" element={<MyBidsPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/community/write" element={<CommunityWritePage />} />
            <Route path="/community/:id" element={<CommunityDetailPage />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/history" element={<ParticipationHistoryPage />} />
            <Route path="/addresses" element={<AddressPage />} />
            <Route path="/deals" element={<DealsListPage />} />
            <Route path="/deals/:id" element={<DealDetailPage />} />
            <Route path="/deals/:id/address" element={<DealAddressSelectPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/terms" element={<PolicyPage type="terms" />} />
            <Route path="/privacy" element={<PolicyPage type="privacy" />} />
            <Route path="/refund-policy" element={<PolicyPage type="refund" />} />
            <Route path="*" element={<Navigate to="/auctions" replace />} />
          </Routes>
        </BrowserRouter>
      </AuctionProvider>
    </ThemeProvider>
  );
}

export default App;
