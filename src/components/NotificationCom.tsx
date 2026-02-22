import { Icon } from '@iconify/react';

export default function NotificationCom(){
    return(      
    <header className="p-4 flex justify-between items-center bg-[#E5E9F0] mx-4 py-4 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0056B3] rounded-full flex items-center justify-center text-white font-bold text-xs">
            DA
          </div>
          <div>
            <h2 className="text-sm font-bold">Hi, Damola</h2>
            <div className="flex items-center gap-1 text-[10px] text-slate-500">
              <span>bpayexu9...ju98</span>
              <Icon icon="solar:copy-bold" className="cursor-pointer" />
            </div>
          </div>
        </div>
        <div className="bg-slate-200 p-2 rounded-full relative">
          <Icon icon="solar:bell-bing-bold" className="text-slate-700 text-xl" />
          <div className="absolute top-2 right-2 w-2 h-2 bg-[#003366] rounded-full border border-white"></div>
        </div>
      </header>)
}