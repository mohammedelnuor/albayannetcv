import { useTranslations } from "next-intl";
import Image from "next/image" ;
import Link from "next/link";




export default function Headerpage(){
      const t = useTranslations('Headerpage');
    return(
        <>
        <header className="mt-24 md:mt-44">
            <div className=" container  m-auto">

                <div className=" "> 

                    <section className="flex flex-col-reverse justify-center items-center  m-auto md:justify-around gap-3 md:flex-row ">
                    <div className="w-fit md:w-1/2 text-start p-4 md:p-6">
                        <h1 className="uppercase text-2xl sm:text-4xl md:text-5xl font-bold mb-4 text-cyan-950">
                        {t("hd1")} <span className="text-orange-500">{t("hd2")}</span> {t("hd3")}
                        </h1>
                        <p className=" text-black leading-relaxed mb-6 font-bold md:text-base  ">
                        {t("pr")}
                        </p>

                        <button className="bg-orange-500 text-white rounded-full cursor-pointer hover:bg-amber-700 hover:text-amber-100 transition duration-[700ms]  w-40 h-11 font-bold"><Link  href={"/products"} >{t("btn")}</Link></button>
                    </div>


                     <div className="w-fit p-2 md:m-2 md:w-1/3 mb-14 m-auto md:mb-0 ">
                        <Image
                        src="/images/h1-removebg-preview.png"
                        alt="logo"
                        width={500}
                        height={500}
                        priority
                    
                        />

                    </div>
                    </section>

                   
                </div>

            </div>
            

        </header>


        

        </>
    )
}