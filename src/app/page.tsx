"use client";

import PageWrapper from "@/components/PageWrapper";
import WalletCard from "@/components/WalletCard";
import ActionButtons from "@/components/ActionButtons";
import InfoBanner from "@/components/InfoBanner";
import AssetTabs from "@/components/AssetTabs";

export default function Home() {
  return (
    <PageWrapper>
      <WalletCard />
      <ActionButtons />
      <InfoBanner />
      <AssetTabs />
    </PageWrapper>
  );
}
