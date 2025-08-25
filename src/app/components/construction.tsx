import { useTranslations } from "next-intl";
import Image from "next/image" ;

export default function Construction() {
  const t = useTranslations('Construction');
  return (
    <main className="min-h-screen  flex flex-col items-center py-0 px-0 mt-36 mb-10">
      <div className="w-full   rounded-none md:rounded-2xl p-0 md:p-12 space-y-10 min-h-screen">
        {/* Header */}
        <header className="  ">
          <div className="flex flex-col md:w-1/2 text-center items-center m-auto p-3 md:p-0">
            <h1 className="text-2xl  font-extrabold tracking-tight mb-2">
              {t("title1")}{" "}
              <span className="text-orange-500">{t("title2")} </span>{t("title3")}
            </h1>
            <p className="text-gray-600  mt-2">
            {t("cop")}
            </p>
          </div>
        </header>

        {/* Services Sections */}
        <section className="grid md:grid-cols-3 gap-8 px-4 md:px-12 py-10">
          {/* Civil and Architectural Works */}
          <div className="bg-white rounded-xl p-6 flex flex-col h-full shadow-md">
            <h2 className="flex items-center text-lg font-bold text-black mb-3">
              {t("titleon")}
            </h2>
            <ul className="list-disc list-inside space-y-1 text-gray-700 flex-1">
              <li>{t("lip")}</li>
              <li>{t("lipp")}</li>
              <li>{t("lippp")}</li>
              <li>{t("lipppp")}</li>
              <li>{t("lippppp")}</li>
            </ul>
          </div>
          {/* Site Surveying and Plan Execution */}
          <div className="bg-white rounded-xl p-6 flex flex-col h-full shadow-md">
            <h2 className="flex items-center text-lg font-bold text-black mb-3">
              {t("titleto")}
            </h2>
            <ul className="list-disc list-inside space-y-1 text-gray-700 flex-1">
              <li>{t("top")}</li>
              <li>{t("topp")}</li>
              <li>{t("toppp")}</li>
              <li>{t("topppp")}</li>
              <li>{t("toppppp")}</li>
              <li>{t("topppppp")}</li>
            </ul>
          </div>
          {/* Concrete Execution */}
          <div className="bg-white rounded-xl p-6 flex flex-col h-full shadow-md">
            <h2 className="flex items-center text-lg font-bold text-black mb-3">
              {t("titlethre")}
            </h2>
            <ul className="list-disc list-inside space-y-1 text-gray-700 flex-1">
              <li>{t("threp")}</li>
              <li>{t("threpp")}</li>
            </ul>
          </div>
        </section>

        {/* Distinguishing Strengths */}
        <section className="flex justify-around flex-col-reverse md:flex-row  w-full mt-36">
          <div className=" rounded-xl p-6 w-full max-w-xl">
            <h2 className="flex items-center text-lg font-bold text-black mb-3 pl-6">
              
              {t("titelfo")}
            </h2>
            <ol className="list-decimal list-inside space-y-1  text-gray-800 pl-2 md:pl-6">
              <li>{t("foli")}</li>
              <li>{t("folii")}</li>
              <li>{t("foliii")}</li>
              <li>I{t("foliiii")}</li>
              <li>{t("foliiiii")}</li>
              <li>{t("foliiiiii")}</li>
            </ol>
          </div>

          <div className="w-fit p-2 md:-mt-6 md:m-2 md:w-1/3 mb-14 m-auto md:mb-0 ">
            <Image
              src="/images/Distinguishing.png"
              alt="logo"
              width={600}
              height={600}
              priority
            />
          </div>
        </section>
      </div>
    </main>
  );
};