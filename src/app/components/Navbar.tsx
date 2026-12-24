'use client'

import Image from "next/image";
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import SetshLangwtch from "./setshLangwtch";
import { useTranslations } from "next-intl";

const navigation = [
  { name: "home", href: "/" },
  { name: "abuot", href: "/abuot" },
  { name: "projects", href: "/products" },
  { name: "contact", href: "/contact" },
]

function classNames(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ')
}

export default function Navbar() {
  const t = useTranslations('Navbar');
  const pathname = usePathname()

  const normalizedPath = pathname.replace(/^\/(ar|en)(?=\/|$)/, '') || '/'

  return (
    <Disclosure as="nav" className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg">
      {({ open }) => (
        <>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative flex h-16 items-center justify-between">
              <div className="flex items-center">
                <Link href="/" className="flex items-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg">
                    <Image
                      src="/images/logo.png"
                      alt="logo"
                      width={40}
                      height={40}
                      priority
                      className="rounded-full"
                    />
                  </div>
                  <span className="ml-2 text-xl font-bold text-gray-900">
                    {t("title")}
                  </span>
                </Link>
              </div>

              <div className="hidden md:block">
                <div className="flex items-center space-x-8">
                  {navigation.map((item) => {
                    const isActive = normalizedPath === item.href

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={classNames(
                          isActive
                            ? 'bg-[#E58B72] text-white'
                            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
                          'rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200'
                        )}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {t(item.name)}
                      </Link>
                    )
                  })}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <SetshLangwtch />

                <div className="md:hidden">
                  <DisclosureButton className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#E58B72]">
                    <span className="sr-only">Toggle main menu</span>
                    {open ? (
                      <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                    ) : (
                      <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                    )}
                  </DisclosureButton>
                </div>
              </div>
            </div>
          </div>

          <DisclosurePanel className="md:hidden border-t border-gray-100 bg-white">
            <div className="space-y-1 px-4 pb-3 pt-2">
              {navigation.map((item) => {
                const isActive = normalizedPath === item.href

                return (
                  <DisclosureButton
                    key={item.name}
                    as={Link}
                    href={item.href}
                    className={classNames(
                      isActive
                        ? 'bg-[#E58B72] text-white'
                        : 'text-gray-700 hover:bg-gray-100',
                      'block rounded-md px-3 py-2 text-base font-medium transition-colors duration-200'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {t(item.name)}
                  </DisclosureButton>
                )
              })}
            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  )
}