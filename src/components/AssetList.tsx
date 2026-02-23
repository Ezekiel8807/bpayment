"use client";

import { SUPPORTED_CRYPTO } from "@/constants";
import AssetCard from "./AssetCard";

export default function AssetList() {
  return (
    <div className="flex flex-col gap-2.5">
      {SUPPORTED_CRYPTO.map((asset, i) => (
        <AssetCard key={i} {...asset} />
      ))}
    </div>
  );
}
