import { Search, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';

export interface AddressFormValues {
  label: string;
  recipient: string;
  phone: string;
  zipCode: string;
  address: string;
  detailAddress: string;
}

interface AddressFormProps {
  title: string;
  submitLabel: string;
  initialValues?: Partial<AddressFormValues>;
  onSubmit: (values: AddressFormValues) => void;
  onCancel?: () => void;
}

const SAMPLE_ADDRESS_RESULTS = [
  { zipCode: '06236', address: '서울특별시 강남구 테헤란로 123' },
  { zipCode: '06611', address: '서울특별시 서초구 서초대로 456' },
  { zipCode: '13529', address: '경기도 성남시 분당구 판교역로 235' },
  { zipCode: '48058', address: '부산광역시 해운대구 센텀남대로 35' },
];

export function AddressForm({
  title,
  submitLabel,
  initialValues,
  onSubmit,
  onCancel,
}: AddressFormProps) {
  const [label, setLabel] = useState(initialValues?.label ?? '');
  const [recipient, setRecipient] = useState(initialValues?.recipient ?? '');
  const [phone, setPhone] = useState(initialValues?.phone ?? '');
  const [zipCode, setZipCode] = useState(initialValues?.zipCode ?? '');
  const [address, setAddress] = useState(initialValues?.address ?? '');
  const [detailAddress, setDetailAddress] = useState(initialValues?.detailAddress ?? '');
  const [searchOpen, setSearchOpen] = useState(false);
  const [addressError, setAddressError] = useState(false);

  const handleSelectSample = (sample: { zipCode: string; address: string }) => {
    setZipCode(sample.zipCode);
    setAddress(sample.address);
    setAddressError(false);
    setSearchOpen(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!recipient.trim()) return;
    if (!address.trim()) {
      setAddressError(true);
      setSearchOpen(true);
      return;
    }
    onSubmit({
      label: label.trim() || '배송지',
      recipient: recipient.trim(),
      phone: phone.trim() || '010-0000-0000',
      zipCode: zipCode.trim() || '00000',
      address: address.trim(),
      detailAddress: detailAddress.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="theme-card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-arcade text-[var(--theme-text-primary)]">{title}</h2>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="theme-icon-btn px-3 py-1 text-xs font-arcade cursor-pointer"
          >
            취소
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="배송지명 (예: 집, 회사)"
          className="rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-white px-3.5 py-2.5 text-sm font-bold focus:outline-none"
        />
        <input
          type="text"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="받는 분 성함 *"
          required
          className="rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-white px-3.5 py-2.5 text-sm font-bold focus:outline-none"
        />
      </div>

      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="연락처 (예: 010-1234-5678)"
        className="rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-white px-3.5 py-2.5 text-sm font-bold focus:outline-none"
      />

      {/* 우편번호 + 기본주소 검색 버튼 영역 */}
      <div className="flex flex-col gap-2">
        <div className="flex items-stretch gap-2">
          <input
            type="text"
            value={zipCode}
            readOnly
            onClick={() => setSearchOpen((prev) => !prev)}
            placeholder="우편번호"
            className="w-32 sm:w-36 rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-[var(--theme-surface-subtle)] px-3.5 py-2.5 text-sm font-bold text-[var(--theme-text-primary)] cursor-pointer focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="theme-secondary-btn inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-arcade shrink-0 cursor-pointer"
          >
            <Search size={15} strokeWidth={2.8} />
            검색
          </button>
        </div>

        <button
          type="button"
          onClick={() => setSearchOpen((prev) => !prev)}
          className={`flex items-center justify-between gap-2 rounded-2xl border-[2.5px] px-3.5 py-2.5 text-left text-sm font-bold transition cursor-pointer ${
            addressError
              ? 'border-rose-500 bg-rose-50 text-rose-600'
              : 'border-[var(--theme-surface-border)] bg-[var(--theme-surface-subtle)] text-[var(--theme-text-primary)]'
          }`}
        >
          <span className={address ? '' : 'text-[var(--theme-text-muted)]'}>
            {address || '기본 주소를 검색해 주세요 *'}
          </span>
          <span className="shrink-0 rounded-lg border-2 border-[var(--theme-surface-border)] bg-white px-2.5 py-0.5 text-xs font-arcade text-[var(--theme-text-primary)]">
            검색
          </span>
        </button>

        {addressError && (
          <p className="text-xs font-extrabold text-rose-600">
            검색 버튼을 눌러 기본 주소를 선택해 주세요.
          </p>
        )}

        {/* 시안용 주소 검색 패널 (추후 카카오/다음 우편번호 API 연동 지점) */}
        {searchOpen && (
          <div className="rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-white p-3.5 shadow-[0_4px_0_var(--theme-surface-border)]">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-arcade text-[var(--theme-text-primary)]">
                주소 검색 (시안용 예시 선택 · 추후 우편번호 API 연동)
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="inline-flex h-6 w-6 items-center justify-center rounded-lg border-2 border-[var(--theme-surface-border)] bg-[var(--theme-surface-subtle)] cursor-pointer"
                aria-label="주소 검색 닫기"
              >
                <X size={13} strokeWidth={2.8} />
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              {SAMPLE_ADDRESS_RESULTS.map((sample) => (
                <button
                  key={sample.zipCode}
                  type="button"
                  onClick={() => handleSelectSample(sample)}
                  className="theme-subtle-box flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs sm:text-sm font-bold text-[var(--theme-text-primary)] hover:bg-amber-100 transition cursor-pointer"
                >
                  <span className="truncate">{sample.address}</span>
                  <span className="shrink-0 text-xs font-arcade text-[var(--theme-text-muted)]">
                    {sample.zipCode}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <input
        type="text"
        value={detailAddress}
        onChange={(e) => setDetailAddress(e.target.value)}
        placeholder="상세 주소 (동/호수)"
        className="rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-white px-3.5 py-2.5 text-sm font-bold focus:outline-none"
      />

      <button type="submit" className="theme-cta-btn mt-1 py-3 text-base font-arcade cursor-pointer">
        {submitLabel}
      </button>
    </form>
  );
}
