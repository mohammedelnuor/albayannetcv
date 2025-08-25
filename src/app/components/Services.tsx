'use client'
import { WrenchScrewdriverIcon } from '@heroicons/react/24/outline'
import { BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { CogIcon } from '@heroicons/react/16/solid';
import { useTranslations } from 'next-intl';

export default function Services() {
  const t = useTranslations('Services');
  return (
     
    <section className="bg-gradient-to-br from-gray-50 to-white py-16 px-4 mt-36">
      <div className="container mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            <span className="text-orange-600">{t("titleone")}</span> {t("titlesec")}
          </h1>
          <p className="max-w-2xl mx-auto text-gray-600 text-sm md:text-base leading-relaxed">
           {t("tp")}
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          
          {/* Civil & Architectural Works */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 md:p-8">
            <div className="flex items-center mb-8 pb-4 border-b-2 border-orange-200">
              <BuildingOfficeIcon className="h-6 w-6 text-orange-500 mr-4" />
              <h4 className="text-lg font-bold text-gray-900">{t("titeleon")} </h4>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4 border-l-4 border-orange-500 pl-6">
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t("onp")}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t("onpp")}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t("onppp")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* General Contracting for Buildings */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 md:p-8">
            <div className="flex items-center mb-8 pb-4 border-b-2 border-orange-200">
              <WrenchScrewdriverIcon className="h-6 w-6 text-orange-500 mr-4" />
              <h4 className="text-lg font-bold text-gray-900">{t("titelto")}</h4>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4 border-l-4 border-orange-500 pl-6">
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t("top")}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t("topp")}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t("toppp")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Infrastructure Development */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 md:p-8 md:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-8 pb-4 border-b-2 border-orange-200">
              <CogIcon className="h-6 w-6 text-orange-500 mr-4" />
              <h4 className="text-lg font-bold text-gray-900">{t("titelithr")}</h4>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4 border-l-4 border-orange-500 pl-6">
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t("threp")}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t("threpp")}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t("threppp")}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}