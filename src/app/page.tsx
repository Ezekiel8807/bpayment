// import Image from "next/image";
import { Icon } from '@iconify/react';


//components
import NotificationCom from "../components/NotificationCom";

export default function Home() {
  return (
<div className="bg-slate-50 min-h-screen font-sans text-slate-900 pt-6 pb-20">
      {/* Top Header Section */}
      <NotificationCom />

      {/* Balance Card */}

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4 px-4 mt-6">
        <button className="flex items-center justify-center gap-2 bg-[#E5E9F0] py-4 rounded-3xl font-semibold text-[#003366] text-sm">
          <Icon icon="mynaui:send" className="text-xl" />
          Send Payment
        </button>
        <button className="flex items-center justify-center gap-2 bg-[#0047AB] py-4 rounded-3xl font-semibold text-white text-sm shadow-lg">
          <Icon icon="solar:qr-code-bold" className="text-xl" />
          Scan QR
        </button>
      </div>

      {/* Fund Wallet Button */}
      <div className="px-4 mt-4">
        <button className="w-full bg-[#0047AB] py-4 rounded-3xl font-bold text-white text-sm">
          Fund wallet
        </button>
      </div>

      {/* Info Box */}
      <div className="mx-4 mt-4 p-4 bg-[#E5E9F0] rounded-xl text-center">
        <p className="text-[8px] text-slate-500 leading-relaxed">
          <span className="text-[#0047AB] font-medium">To fund & payment</span>, enter the amount, choose your network, and confirm. <br />
          You can transfer funds back to your Tribes Wallet anytime using the same steps.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 mt-8">
        <button className="flex-1 py-4 text-sm font-bold border-b-2 border-[#003366]">Your Assets</button>
        <button className="flex-1 py-4 text-sm font-medium text-slate-400">Recent Transactions</button>
      </div>

      {/* Asset List */}
      <div className="px-4 mt-4 space-y-3">
        {[
          { name: 'USDT', sub: 'Tether', val: '2450.5', usd: '$10,687', icon: 'cryptocurrency-color:usdt', iconBg: 'bg-teal-50' },
          { name: 'BTC', sub: 'Bitcoin', val: '2450.5', usd: '$10,687', icon: 'logos:bitcoin', iconBg: 'bg-orange-50' },
          { name: 'BNB Smart Chain', sub: 'Tether', val: '2450.5', usd: '$10,687', icon: 'cryptocurrency-color:bnb', iconBg: 'bg-yellow-50' },
          { name: 'USDC', sub: 'USD', val: '2450.5', usd: '$10,687', icon: 'cryptocurrency-color:usdc', iconBg: 'bg-blue-50' },
        ].map((asset, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`${asset.iconBg} p-2 rounded-lg`}>
                <Icon icon={asset.icon} className="text-2xl" />
              </div>
              <div>
                <h4 className="text-sm font-bold">{asset.name}</h4>
                <p className="text-xs text-slate-400">{asset.sub}</p>
              </div>
            </div>
            <div className="text-right">
              <h4 className="text-sm font-bold">{asset.val}</h4>
              <p className="text-xs text-slate-400">{asset.usd}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center py-3">
        <div className="flex flex-col items-center gap-1 text-[#003366]">
          <span className="text-[10px] font-medium">Home</span>
          <Icon icon="solar:home-2-bold" className="text-xl" />
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <span className="text-[10px] font-medium">Activities</span>
          <Icon icon="solar:history-bold" className="text-xl" />
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <span className="text-[10px] font-medium">Bonuses</span>
          <Icon icon="solar:chart-2-bold" className="text-xl" />
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <span className="text-[10px] font-medium">Account</span>
          <Icon icon="solar:hamburger-menu-bold" className="text-xl" />
        </div>
      </nav>
    </div>
  );
}
