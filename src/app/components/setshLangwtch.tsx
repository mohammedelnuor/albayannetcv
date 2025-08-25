"use client";
import Image from "next/image" ;
import Link from 'next/link'
import React from 'react'
import { usePathname } from "next/navigation";

export default function SetshLangwtch() {
  const pathname = usePathname();

  // إزالة الـ locale الحالي (en أو ar) من الرابط
  const getPathWithLocale = (locale: string) => {
    return `/${locale}${pathname.replace(/^\/(en|ar)/, "")}`;
  };

  return (
    <div className="flex flex-row gap-2">
      <Link href={getPathWithLocale("en")}>
        <Image src="/images/arr.jpg" alt="en" width={29} height={29} priority />
      </Link>

      <Link href={getPathWithLocale("ar")}>
        <Image src="/images/err.jpg" alt="ar" width={29} height={29} priority />
      </Link>
    </div>
  );
}
