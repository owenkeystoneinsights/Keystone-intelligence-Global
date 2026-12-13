import React, { useMemo, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Check,
  Copy,
  Download,
  Mail,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  buildDuitNowQrPayload,
  generateReferenceId,
  KEYSTONE_DIGITAL_MERCHANT,
} from '../utils/duitnowEmv';

interface DynamicPaymentGatewayProps {
  lang: string;
}

const PRESET_AMOUNTS = [100, 500, 1000, 2500, 5000];

const COPY: Record<
  string,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    modeDynamic: string;
    modeStatic: string;
    amountLabel: string;
    customPlaceholder: string;
    openAmountNote: string;
    referenceLabel: string;
    regenerate: string;
    payerLabel: string;
    payerPlaceholder: string;
    tabDynamicQr: string;
    tabOfficialCard: string;
    scanPrompt: string;
    merchantLabel: string;
    merchantIdLabel: string;
    currencyLabel: string;
    crcLabel: string;
    copyRef: string;
    copied: string;
    downloadQr: string;
    confirmEmail: string;
    compatibility: string;
    dynamicBadge: string;
    staticBadge: string;
  }
> = {
  EN: {
    eyebrow: 'PAY WITH DUITNOW QR',
    title: 'Make a Payment',
    subtitle:
      'Choose an amount below to create a ready-to-scan DuitNow QR code for Keystone Digital Sdn Bhd, or switch to open-amount mode to enter the figure in your bank app.',
    modeDynamic: 'Set Exact Amount',
    modeStatic: 'Enter Amount in App',
    amountLabel: 'Amount (MYR)',
    customPlaceholder: 'Type a custom amount in MYR',
    openAmountNote: 'Open-amount mode lets you enter any MYR amount directly in your banking or eWallet app.',
    referenceLabel: 'Payment Reference',
    regenerate: 'New Reference',
    payerLabel: 'Your Name or Company (Optional)',
    payerPlaceholder: 'e.g. Acme Holdings Sdn Bhd',
    tabDynamicQr: 'Custom QR Code',
    tabOfficialCard: 'Official QR Card',
    scanPrompt: 'Scan with any Malaysian bank app, Touch ’n Go eWallet, or supported regional QR app',
    merchantLabel: 'Recipient',
    merchantIdLabel: 'Merchant',
    currencyLabel: 'Currency',
    crcLabel: 'Verified',
    copyRef: 'Copy Reference',
    copied: 'Copied',
    downloadQr: 'Save QR Code',
    confirmEmail: 'Send Payment Receipt',
    compatibility:
      'Works with Maybank MAE, CIMB Octo, Touch ’n Go eWallet, Public Bank, RHB, Hong Leong, GrabPay, Boost, Singapore PayNow, Thailand PromptPay, and Indonesia QRIS.',
    dynamicBadge: 'Amount Pre-filled',
    staticBadge: 'Open Amount',
  },
  CN: {
    eyebrow: 'DUITNOW 扫码付款',
    title: '在线付款',
    subtitle:
      '选择或输入马币 (MYR) 金额，立即生成适用于 Keystone Digital Sdn Bhd 的 DuitNow 收款码，也可在银行应用中自行输入金额。',
    modeDynamic: '指定金额',
    modeStatic: '在应用中输入金额',
    amountLabel: '付款金额 (MYR)',
    customPlaceholder: '输入自定义马币金额',
    openAmountNote: '自由金额模式下，扫码后可在您的银行或电子钱包应用中直接输入金额。',
    referenceLabel: '付款参考号',
    regenerate: '更换参考号',
    payerLabel: '付款人或公司名称（选填）',
    payerPlaceholder: '例如：星河控股有限公司',
    tabDynamicQr: '自定义收款码',
    tabOfficialCard: '官方收款卡',
    scanPrompt: '使用任意马来西亚银行应用、Touch ’n Go 电子钱包或跨境扫码付款',
    merchantLabel: '收款方',
    merchantIdLabel: '商户',
    currencyLabel: '币种',
    crcLabel: '已核验',
    copyRef: '复制参考号',
    copied: '已复制',
    downloadQr: '保存二维码',
    confirmEmail: '发送付款回执',
    compatibility:
      '支持 Maybank MAE、CIMB Octo、Touch ’n Go、大众银行、RHB、丰隆银行、GrabPay、Boost、新加坡 PayNow、泰国 PromptPay 及印尼 QRIS。',
    dynamicBadge: '已自动填入金额',
    staticBadge: '自由输入金额',
  },
  MY: {
    eyebrow: 'BAYAR DENGAN DUITNOW QR',
    title: 'Buat Pembayaran',
    subtitle:
      'Pilih jumlah di bawah untuk menghasilkan kod QR DuitNow sedia diimbas bagi Keystone Digital Sdn Bhd, atau pilih jumlah terbuka untuk dimasukkan dalam aplikasi bank anda.',
    modeDynamic: 'Tetapkan Jumlah',
    modeStatic: 'Masukkan dalam Aplikasi',
    amountLabel: 'Jumlah (MYR)',
    customPlaceholder: 'Masukkan jumlah MYR',
    openAmountNote: 'Mod jumlah terbuka membolehkan anda memasukkan sebarang jumlah terus dalam aplikasi bank atau e-dompet anda.',
    referenceLabel: 'Rujukan Pembayaran',
    regenerate: 'Rujukan Baharu',
    payerLabel: 'Nama atau Syarikat Anda (Pilihan)',
    payerPlaceholder: 'cth. Syarikat Maju Sdn Bhd',
    tabDynamicQr: 'Kod QR Tersuai',
    tabOfficialCard: 'Kad QR Rasmi',
    scanPrompt: 'Imbas dengan mana-mana aplikasi bank Malaysia, Touch ’n Go eWallet, atau DuitNow serantau',
    merchantLabel: 'Penerima',
    merchantIdLabel: 'Peniaga',
    currencyLabel: 'Mata Wang',
    crcLabel: 'Disahkan',
    copyRef: 'Salin Rujukan',
    copied: 'Disalin',
    downloadQr: 'Simpan Kod QR',
    confirmEmail: 'Hantar Resit Bayaran',
    compatibility:
      'Serasi dengan Maybank MAE, CIMB Octo, Touch ’n Go eWallet, Public Bank, RHB, Hong Leong, GrabPay, Boost, PayNow (SG), PromptPay (TH), dan QRIS (ID).',
    dynamicBadge: 'Jumlah Diisi Automatik',
    staticBadge: 'Jumlah Terbuka',
  },
  JP: {
    eyebrow: 'DUITNOW QR お支払い',
    title: 'お支払い',
    subtitle:
      '金額を選ぶだけで Keystone Digital Sdn Bhd 宛の DuitNow QR コードをすぐに作成できます。銀行アプリ側で金額を入力するモードも選べます。',
    modeDynamic: '金額を指定する',
    modeStatic: 'アプリで金額を入力',
    amountLabel: 'お支払い金額 (MYR)',
    customPlaceholder: '任意のMYR金額を入力',
    openAmountNote: '自由金額モードでは、スキャン後に銀行アプリや電子ウォレット側で金額を入力できます。',
    referenceLabel: 'お支払い参照番号',
    regenerate: '番号を更新',
    payerLabel: 'お名前または会社名（任意）',
    payerPlaceholder: '例：株式会社キーストーン',
    tabDynamicQr: '金額付きQRコード',
    tabOfficialCard: '公式QRカード',
    scanPrompt: 'マレーシアの銀行アプリ、Touch ’n Go eWallet、対応する海外QR決済アプリでスキャンしてください',
    merchantLabel: 'お支払い先',
    merchantIdLabel: '加盟店',
    currencyLabel: '通貨',
    crcLabel: '確認済み',
    copyRef: '参照番号をコピー',
    copied: 'コピーしました',
    downloadQr: 'QRコードを保存',
    confirmEmail: '支払い完了をメールで知らせる',
    compatibility:
      'Maybank MAE、CIMB Octo、Touch ’n Go eWallet、Public Bank、RHB、Hong Leong、GrabPay、Boost、PayNow（シンガポール）、PromptPay（タイ）、QRIS（インドネシア）に対応。',
    dynamicBadge: '金額入力済み',
    staticBadge: '自由金額',
  },
};

export const DynamicPaymentGateway: React.FC<DynamicPaymentGatewayProps> = ({ lang }) => {
  const c = COPY[lang] || COPY.EN;
  const [mode, setMode] = useState<'dynamic' | 'static'>('dynamic');
  const [amountInput, setAmountInput] = useState<string>('500.00');
  const [reference, setReference] = useState<string>(() => generateReferenceId());
  const [payerName, setPayerName] = useState<string>('');
  const [cardView, setCardView] = useState<'live' | 'official'>('live');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const qrContainerRef = useRef<HTMLDivElement>(null);

  const parsedAmount = useMemo(() => {
    const cleaned = amountInput.replace(/,/g, '').trim();
    if (!cleaned) return null;
    const n = Number(cleaned);
    if (!Number.isFinite(n) || n < 0.01) return null;
    return Math.min(n, 999999.99);
  }, [amountInput]);

  const builtQr = useMemo(() => {
    return buildDuitNowQrPayload({
      amountMyr: mode === 'dynamic' ? parsedAmount : null,
      reference: mode === 'dynamic' ? reference : '',
      mode,
    });
  }, [mode, parsedAmount, reference]);

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownloadSvg = () => {
    const svgEl = qrContainerRef.current?.querySelector('svg');
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgEl);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const suffix = builtQr.formattedAmount ? `MYR${builtQr.formattedAmount}` : 'OPEN';
    a.download = `KeystoneDigital-DuitNow-${builtQr.sanitizedReference || 'STATIC'}-${suffix}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const mailtoConfirmationHref = useMemo(() => {
    const subject = encodeURIComponent(
      `DuitNow Payment Advice · ${builtQr.sanitizedReference || 'Keystone Digital'}${
        builtQr.formattedAmount ? ` (MYR ${builtQr.formattedAmount})` : ''
      }`
    );
    const body = encodeURIComponent(
      [
        'Hello Keystone Digital team,',
        '',
        'Please find my DuitNow settlement details below:',
        `- Merchant: ${KEYSTONE_DIGITAL_MERCHANT.displayName} (${KEYSTONE_DIGITAL_MERCHANT.registrationNo})`,
        `- Reference ID: ${builtQr.sanitizedReference || 'N/A'}`,
        `- Amount (MYR): ${builtQr.formattedAmount ? `RM ${builtQr.formattedAmount}` : 'Open Amount'}`,
        `- Payer / Organization: ${payerName.trim() || 'Not specified'}`,
        `- EMVCo CRC-16: ${builtQr.crc}`,
        '',
        '(Please attach your DuitNow / eWallet transaction receipt screenshot to this email.)',
      ].join('\n')
    );
    return `mailto:owenlim@keystonedigital.com.my?cc=owenlim@keystoneinsights.org&subject=${subject}&body=${body}`;
  }, [builtQr, payerName]);

  return (
    <section
      id="payment"
      className="border-b border-[var(--border-muted)] bg-[var(--bg-canvas)] py-16 sm:py-20 px-4 sm:px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[var(--accent-taupe)] font-semibold mb-2">
            <QrCode size={13} className="text-[#E6005C]" />
            <span>{c.eyebrow}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal text-[var(--ink-primary)] tracking-tight">
            {c.title}
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT: INTERACTIVE PAYMENT BUILDER */}
          <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-muted)] rounded-2xl p-5 sm:p-7 shadow-xs space-y-6">
            {/* Mode Switch */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-muted)]">
              <div className="inline-flex rounded-lg bg-[var(--bg-canvas)] p-1 border border-[var(--border-muted)]">
                <button
                  type="button"
                  onClick={() => {
                    setMode('dynamic');
                    setCardView('live');
                  }}
                  className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors cursor-pointer ${
                    mode === 'dynamic'
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {c.modeDynamic}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('static')}
                  className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors cursor-pointer ${
                    mode === 'static'
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {c.modeStatic}
                </button>
              </div>

              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--ink-secondary)]">
                <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                <span>PayNet Malaysia National QR</span>
              </div>
            </div>

            {/* Amount Presets & Input */}
            {mode === 'dynamic' ? (
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="duitnow-amount"
                    className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--ink-secondary)] font-semibold mb-2"
                  >
                    {c.amountLabel}
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {PRESET_AMOUNTS.map((amt) => {
                      const active = parsedAmount === amt;
                      return (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => {
                            setAmountInput(amt.toFixed(2));
                            setCardView('live');
                          }}
                          className={`px-3 py-1.5 text-xs font-mono tabular-nums font-medium rounded-md border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#E6005C] text-white border-[#E6005C]'
                              : 'bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-muted)] hover:border-[var(--ink-primary)]'
                          }`}
                        >
                          RM {amt.toLocaleString('en-MY')}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-sm font-mono font-semibold text-[var(--ink-secondary)] select-none">
                      MYR
                    </span>
                    <input
                      id="duitnow-amount"
                      type="number"
                      inputMode="decimal"
                      min="0.01"
                      max="999999.99"
                      step="0.01"
                      value={amountInput}
                      onChange={(e) => {
                        setAmountInput(e.target.value);
                        setCardView('live');
                      }}
                      placeholder={c.customPlaceholder}
                      className="w-full pl-14 pr-4 py-3 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-muted)] focus:border-[var(--ink-primary)] focus:outline-none text-lg font-mono tabular-nums font-semibold text-[var(--ink-primary)]"
                    />
                  </div>
                </div>

                {/* Reference ID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="duitnow-ref"
                        className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--ink-secondary)] font-semibold"
                      >
                        {c.referenceLabel}
                      </label>
                      <button
                        type="button"
                        onClick={() => setReference(generateReferenceId())}
                        className="inline-flex items-center gap-1 text-[10px] font-mono text-[var(--accent-taupe)] hover:text-[var(--ink-primary)] cursor-pointer"
                      >
                        <RefreshCw size={10} />
                        <span>{c.regenerate}</span>
                      </button>
                    </div>
                    <input
                      id="duitnow-ref"
                      type="text"
                      maxLength={20}
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-muted)] focus:border-[var(--ink-primary)] focus:outline-none text-xs font-mono tabular-nums text-[var(--ink-primary)] uppercase"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="duitnow-payer"
                      className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--ink-secondary)] font-semibold mb-1.5"
                    >
                      {c.payerLabel}
                    </label>
                    <input
                      id="duitnow-payer"
                      type="text"
                      value={payerName}
                      onChange={(e) => setPayerName(e.target.value)}
                      placeholder={c.payerPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-muted)] focus:border-[var(--ink-primary)] focus:outline-none text-xs text-[var(--ink-primary)]"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-muted)] text-xs text-[var(--ink-secondary)] leading-relaxed">
                {c.openAmountNote}
              </div>
            )}

            {/* Verified Merchant Specification Table (No raw credential IDs exposed) */}
            <div className="pt-4 border-t border-[var(--border-muted)] grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-secondary)]">
                  {c.merchantLabel}
                </div>
                <div className="font-semibold text-[var(--ink-primary)] mt-0.5">
                  Keystone Digital
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-secondary)]">
                  {c.currencyLabel}
                </div>
                <div className="font-mono tabular-nums text-[var(--ink-primary)] mt-0.5">
                  MYR · DuitNow
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-secondary)]">
                  Settlement Rail
                </div>
                <div className="font-mono text-emerald-700 font-medium mt-0.5">
                  PayNet EMVCo Active
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {builtQr.sanitizedReference && (
                <button
                  type="button"
                  onClick={() => handleCopy('ref', builtQr.sanitizedReference)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-medium rounded-md border border-[var(--border-muted)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors cursor-pointer"
                >
                  {copiedKey === 'ref' ? (
                    <Check size={13} className="text-emerald-600" />
                  ) : (
                    <Copy size={13} />
                  )}
                  <span>{copiedKey === 'ref' ? c.copied : c.copyRef}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleDownloadSvg}
                disabled={cardView !== 'live'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-medium rounded-md border border-[var(--border-muted)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] disabled:opacity-45 transition-colors cursor-pointer"
              >
                <Download size={13} />
                <span>{c.downloadQr}</span>
              </button>

              <a
                href={mailtoConfirmationHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-medium rounded-md bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:opacity-90 transition-opacity"
              >
                <Mail size={13} />
                <span>{c.confirmEmail}</span>
              </a>
            </div>

            <p className="text-[11px] text-[var(--ink-secondary)] leading-relaxed pt-2 border-t border-[var(--border-muted)]/60">
              {c.compatibility}
            </p>
          </div>

          {/* RIGHT: SCANNABLE DUITNOW QR CARD */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-md bg-[var(--bg-surface)] border border-[var(--border-muted)] rounded-2xl overflow-hidden shadow-md">
              {/* Top view switcher */}
              <div className="px-4 py-3 bg-[var(--bg-canvas)] border-b border-[var(--border-muted)] flex items-center justify-between gap-2">
                <div className="inline-flex gap-1">
                  <button
                    type="button"
                    onClick={() => setCardView('live')}
                    className={`px-2.5 py-1 text-[11px] font-mono rounded transition-colors cursor-pointer ${
                      cardView === 'live'
                        ? 'bg-[#E6005C] text-white font-semibold'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {c.tabDynamicQr}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardView('official')}
                    className={`px-2.5 py-1 text-[11px] font-mono rounded transition-colors cursor-pointer ${
                      cardView === 'official'
                        ? 'bg-[#E6005C] text-white font-semibold'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {c.tabOfficialCard}
                  </button>
                </div>

                <span className="text-[10px] font-mono text-[var(--ink-secondary)]">
                  {builtQr.initiationMethod === '12' ? c.dynamicBadge : c.staticBadge}
                </span>
              </div>

              {cardView === 'live' ? (
                <div className="bg-[#E6005C] p-5 sm:p-6">
                  <div className="bg-white rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center shadow-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles size={14} className="text-[#E6005C]" />
                      <span className="text-sm font-bold tracking-tight text-slate-900">
                        Duit<span className="text-[#E6005C]">Now</span> QR
                      </span>
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-4">
                      Malaysia National QR · EMVCo
                    </div>

                    {/* Live Generated Scannable EMVCo QR */}
                    <div
                      ref={qrContainerRef}
                      className="p-3 bg-white rounded-xl border border-rose-100 shadow-2xs"
                    >
                      <QRCodeSVG
                        value={builtQr.payload}
                        size={212}
                        level="M"
                        bgColor="#FFFFFF"
                        fgColor="#D90057"
                        marginSize={2}
                      />
                    </div>

                    <div className="mt-4 w-full pt-3 border-t border-slate-100">
                      <div className="text-base font-bold text-slate-900">
                        Keystone Digital
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                        Keystone Digital Sdn Bhd · Malaysia
                      </div>

                      <div className="mt-3 flex items-baseline justify-center gap-2">
                        <span className="text-xs font-mono uppercase text-slate-500">
                          {builtQr.formattedAmount ? 'MYR' : 'OPEN'}
                        </span>
                        <span className="text-2xl font-mono tabular-nums font-bold text-[#D90057]">
                          {builtQr.formattedAmount
                            ? Number(builtQr.formattedAmount).toLocaleString('en-MY', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })
                            : 'ANY AMOUNT'}
                        </span>
                      </div>

                      {builtQr.sanitizedReference && (
                        <div className="mt-1.5 text-[11px] font-mono tabular-nums text-slate-600">
                          REF: {builtQr.sanitizedReference}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-[11px] text-white/90 text-center mt-3.5 leading-snug">
                    {c.scanPrompt}
                  </p>
                </div>
              ) : (
                <div className="p-5 bg-white flex flex-col items-center">
                  <img
                    src="/assets/aistudio/PNG_image_39748766.png"
                    alt="Official Keystone Digital DuitNow Touch 'n Go eWallet Static QR"
                    className="w-full max-w-[300px] h-auto rounded-xl object-contain shadow-xs"
                    loading="lazy"
                  />
                  <p className="text-[11px] text-slate-600 text-center mt-3">
                    {c.scanPrompt}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
