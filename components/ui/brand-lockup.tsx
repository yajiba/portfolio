import Image from "next/image";
import { profile } from "@/content/profile";

export function BrandLockup() {
  return (
    <Image src="/brand/Minimal forest-green JA brand lockup.png" alt={profile.name}
      width={168} height={56} className="brand-logo" />
  );
}
