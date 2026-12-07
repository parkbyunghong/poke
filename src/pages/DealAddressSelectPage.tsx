import { Check, MapPin, Plus } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AddressForm, type AddressFormValues } from '@/components/address/AddressForm';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuction } from '@/context/AuctionContext';

export function DealAddressSelectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { deals, addresses, addAddress, updateDealAddress } = useAuction();

  const deal = deals.find((d) => d.id === id) ?? deals[0];
  const defaultAddrId = addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? '';
  const initialSelectedId = deal?.shippingAddressId ?? defaultAddrId;

  const [selectedId, setSelectedId] = useState<string>(initialSelectedId);
  const [showAddForm, setShowAddForm] = useState(false);

  if (!deal) return null;

  const handleConfirm = (addrId: string) => {
    updateDealAddress(deal.id, addrId);
    navigate(`/deals/${deal.id}`, { replace: true });
  };

  const handleAddAndSelect = (values: AddressFormValues) => {
    const newId = addAddress(values);
    updateDealAddress(deal.id, newId);
    navigate(`/deals/${deal.id}`, { replace: true });
  };

  return (
    <AppLayout sectionLabel="배송지 선택" showBackButton hideBottomNav>
      <div className="mx-auto max-w-[760px] flex flex-col gap-4">
        {/* 상단 헤더 */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="inline-flex items-center gap-2 rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-white/95 px-4 py-2 text-xl font-arcade text-[var(--theme-text-primary)] shadow-[0_4px_0_var(--theme-surface-border)]">
              <MapPin size={20} className="text-emerald-600" strokeWidth={2.6} />
              배송지 선택
            </h1>
            <p className="mt-2 inline-block rounded-full bg-slate-950/45 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
              {deal.title} 상품을 받을 배송지를 선택해 주세요
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="theme-secondary-btn inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-arcade cursor-pointer"
          >
            <Plus size={17} strokeWidth={2.8} />
            {showAddForm ? '닫기' : '새 배송지 추가'}
          </button>
        </div>

        {/* 새 배송지 바로 추가 폼 */}
        {showAddForm && (
          <AddressForm
            title="새 배송지 추가 후 바로 선택"
            submitLabel="등록하고 이 배송지로 선택"
            onSubmit={handleAddAndSelect}
            onCancel={() => setShowAddForm(false)}
          />
        )}

        {/* 등록된 배송지 선택 목록 */}
        {addresses.length === 0 ? (
          <div className="theme-card p-10 text-center">
            <p className="text-base font-arcade text-[var(--theme-text-secondary)]">
              등록된 배송지가 없습니다. 새 배송지를 추가해 주세요.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {addresses.map((item) => {
              const isSelected = selectedId === item.id;
              return (
                <article
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`theme-card theme-card-interactive p-5 flex flex-col gap-3 cursor-pointer ${
                    isSelected ? 'theme-card-won' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--theme-surface-border)] ${
                          isSelected ? 'bg-emerald-400 text-slate-900' : 'bg-white'
                        }`}
                      >
                        {isSelected && <Check size={14} strokeWidth={3} />}
                      </span>
                      <span className="text-lg font-arcade text-[var(--theme-text-primary)]">
                        {item.label}
                      </span>
                      {item.isDefault && (
                        <span className="rounded-full border-2 border-[var(--theme-surface-border)] bg-emerald-300 px-2.5 py-0.5 text-[11px] font-arcade text-slate-900">
                          기본 배송지
                        </span>
                      )}
                    </div>

                    {isSelected && (
                      <span className="rounded-full border-2 border-[var(--theme-surface-border)] bg-rose-500 px-2.5 py-0.5 text-[11px] font-arcade text-white">
                        선택됨
                      </span>
                    )}
                  </div>

                  <div className="theme-subtle-box rounded-2xl p-3.5 text-sm font-bold text-[var(--theme-text-secondary)] space-y-1">
                    <p className="text-[var(--theme-text-primary)]">
                      {item.recipient} · {item.phone}
                    </p>
                    <p>
                      ({item.zipCode}) {item.address} {item.detailAddress}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 하단 적용 버튼 */}
        {addresses.length > 0 && (
          <button
            type="button"
            onClick={() => handleConfirm(selectedId)}
            className="theme-cta-btn mt-1 w-full py-4 text-xl font-arcade cursor-pointer"
          >
            선택한 배송지로 변경하기
          </button>
        )}
      </div>
    </AppLayout>
  );
}
