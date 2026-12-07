import { Check, MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { AddressForm, type AddressFormValues } from '@/components/address/AddressForm';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuction } from '@/context/AuctionContext';
import type { ShippingAddress } from '@/types/auction';

export function AddressPage() {
  const { addresses, addAddress, updateAddress, setDefaultAddress, removeAddress } = useAuction();
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<ShippingAddress | null>(null);

  const closeForm = () => {
    setEditingItem(null);
    setShowForm(false);
  };

  const openAddForm = () => {
    if (showForm && !editingItem) {
      closeForm();
      return;
    }
    setEditingItem(null);
    setShowForm(true);
  };

  const openEditForm = (item: ShippingAddress) => {
    setEditingItem(item);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (values: AddressFormValues) => {
    if (editingItem) {
      updateAddress(editingItem.id, values);
    } else {
      addAddress(values);
    }
    closeForm();
  };

  return (
    <AppLayout sectionLabel="배송지 관리" showBackButton>
      <div className="mx-auto max-w-[760px] flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="inline-flex items-center gap-2 rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-white/95 px-4 py-2 text-xl font-arcade text-[var(--theme-text-primary)] shadow-[0_4px_0_var(--theme-surface-border)]">
            <MapPin size={20} className="text-emerald-600" strokeWidth={2.6} />
            배송지 관리
          </h1>
          <button
            type="button"
            onClick={openAddForm}
            className="theme-cta-btn inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-arcade cursor-pointer"
          >
            <Plus size={17} strokeWidth={2.8} />
            {showForm && !editingItem ? '닫기' : '새 배송지 추가'}
          </button>
        </div>

        {showForm && (
          <AddressForm
            key={editingItem?.id ?? 'new'}
            title={editingItem ? '배송지 수정' : '새 배송지 등록'}
            submitLabel={editingItem ? '수정 내용 저장' : '배송지 저장'}
            initialValues={editingItem ?? undefined}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        )}

        {addresses.length === 0 ? (
          <div className="theme-card p-10 text-center">
            <p className="text-base font-arcade text-[var(--theme-text-secondary)]">
              등록된 배송지가 없습니다.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {addresses.map((item) => (
              <article key={item.id} className="theme-card p-5 flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-arcade text-[var(--theme-text-primary)]">
                      {item.label}
                    </span>
                    {item.isDefault && (
                      <span className="inline-flex items-center gap-1 rounded-full border-2 border-[var(--theme-surface-border)] bg-emerald-400 px-2.5 py-0.5 text-[11px] font-arcade text-slate-900">
                        <Check size={12} strokeWidth={3} />
                        기본 배송지
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {!item.isDefault && (
                      <button
                        type="button"
                        onClick={() => setDefaultAddress(item.id)}
                        className="theme-icon-btn px-3 py-1 text-xs font-arcade cursor-pointer"
                      >
                        기본 설정
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openEditForm(item)}
                      className="theme-icon-btn inline-flex items-center gap-1 px-3 py-1 text-xs font-arcade text-[var(--theme-text-primary)] cursor-pointer"
                    >
                      <Pencil size={13} strokeWidth={2.6} />
                      수정
                    </button>
                    <button
                      type="button"
                      onClick={() => removeAddress(item.id)}
                      className="theme-icon-btn inline-flex h-8 w-8 items-center justify-center text-rose-500 cursor-pointer"
                      aria-label="배송지 삭제"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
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
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
