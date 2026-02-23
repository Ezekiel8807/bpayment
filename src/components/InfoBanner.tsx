interface InfoBannerProps {
  highlightText?: string;
  bodyText?: string;
}

export default function InfoBanner({
  highlightText = "To fund & payment",
  bodyText = "enter the amount, choose your network, and confirm. You can transfer funds back to your Tribes Wallet anytime using the same steps.",
}: InfoBannerProps) {
  return (
    <div className="mx-4 mt-3 p-3 bg-[#eaedf2] dark:bg-slate-800/60 rounded-xl border border-[#d8dde5] dark:border-slate-700">
      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        <span className="text-[#0052b4] font-semibold">{highlightText}</span>
        {", "}
        {bodyText}
      </p>
    </div>
  );
}
