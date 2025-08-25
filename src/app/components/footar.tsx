import { useTranslations } from "next-intl";
import Link from "next/link";


export default function Footar(){
  const t = useTranslations('Footer');
    return(
        <>

        <footer className="bg-gray-900 text-white pt-16 pb-6 rounded-t-lg">
          <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        
            {/* Column 1: Company Info */}
            <div>
              <h4 className="text-orange-500 font-bold mb-3">{t("title")}</h4>
              <p className="text-gray-400">{t("tip")}</p>
            </div>
        
            {/* Column 2: Products / Projects */}
            <div>
              <h4 className="text-orange-500 font-bold mb-3">{t("ourProjects")}</h4>
              <ul className="space-y-2">
                <li><Link href='products'  className="hover:text-orange-400 transition"> {t("service1")} </Link> </li>
                  <li><Link href='products'  className="hover:text-orange-400 transition"> {t("service2")} </Link> </li>
                    <li><Link href='products'  className="hover:text-orange-400 transition"> {t("service3")} </Link> </li>
                      <li><Link href='products'  className="hover:text-orange-400 transition"> {t("service4")} </Link> </li>
                        <li><Link href='products'  className="hover:text-orange-400 transition"> {t("service5")} </Link> </li>
                
               
              </ul>
            </div>
        
            {/* Column 3: Email then Phone */}
            <div>
              <h4 className="text-orange-500 font-bold mb-3">{t("Email")}</h4>
              <p>{t("email1")}</p>
              <div className="mt-4">
                <h4 className="text-orange-500 font-bold mb-2">{t("Phone")}</h4>
                <ul className="space-y-1">
                  <li>📞{t("phone1")} </li>
                  <li>📞 {t("phone2")} </li>
                  <li>📞 {t("phone3")}</li>
                   
                </ul>
              </div>
            </div>
        
            {/* Column 4: Info Navigation */}
            <div>
              <h4 className="text-orange-500 font-bold mb-3">{t("titleInfo")}</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="hover:text-orange-400 transition">{t("Home")}</Link></li>
                <li><Link href="/products" className="hover:text-orange-400 transition">{t("Project")}</Link></li>
                <li><Link href="/abuot" className="hover:text-orange-400 transition">{t("AboutUs")}</Link></li>
                <li><Link href="/contact" className="hover:text-orange-400 transition">{t("Contact")}</Link></li>
              </ul>
            </div>
          </div>
        
          {/* Bottom Row */}
          <div className="mt-10 text-center text-gray-400 text-sm">
           {t("copyRight")}
          </div>
        </footer>
        
        </>
    )
}