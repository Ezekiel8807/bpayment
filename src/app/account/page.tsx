import { Icon } from '@iconify/react';



export default function Account(){
    return <>
          <section className="mx-4 mt-4 p-6 bg-[#003366] rounded-[2rem] text-white relative overflow-hidden">
        <div className="flex justify-between items-start">
          <p className="text-[10px] uppercase tracking-wider opacity-80">Total Balance</p>
          <Icon icon="solar:eye-closed-bold" className="text-lg opacity-80" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <h1 className="text-3xl font-bold">$10,687.34</h1>
          <span className="text-[10px] opacity-70">USD</span>
        </div>
        <div className="mt-4 flex items-center gap-1 bg-[#1A4775] w-fit px-2 py-1 rounded-md">
          <Icon icon="solar:wallet-money-bold" className="text-yellow-500 text-xs" />
          <span className="text-[10px] font-medium">$0.00</span>
        </div>
      </section>

    </>
}