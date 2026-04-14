import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  cardBaseClass,
  cardGapClass,
  cardInteractiveClass,
  sectionContentSpacingClass,
  sectionPaddingClass,
} from "@/components/ui/styles";

const strengths = [
  "專注工業現場整合",
  "客製化系統設計能力",
  "長期維運與技術支援",
];

export default function AboutPage() {
  return (
    <div className="min-h-full bg-[#0f172a] text-white">
      <Header />

      <main className="flex-1">
        <section className="bg-[#0f172a]">
          <Container
            className={`grid grid-cols-1 gap-10 ${sectionPaddingClass} lg:grid-cols-2 lg:items-center`}
          >
            <div>
              <p className="text-sm font-semibold tracking-wide text-blue-300">
                ABOUT US
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                關於資治資訊
              </h1>
              <p className="mt-6 text-base leading-8 text-gray-300">
                資治資訊專注於工業自動化與數據整合，協助企業將設備、儀器、條碼與製程資訊整合，
                建立可監控、可追溯、可分析的管理基礎。
              </p>
            </div>

            <div className={`${cardBaseClass} p-6`}>
              <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-blue-500/40 bg-gray-900/70 text-gray-400">
                Image Placeholder
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-gray-900">
          <Container className={sectionPaddingClass}>
            <SectionHeading title="三大特色" />

            <div
              className={`${sectionContentSpacingClass} grid grid-cols-1 ${cardGapClass} sm:grid-cols-2 lg:grid-cols-3`}
            >
              {strengths.map((item, index) => (
                <article key={item} className={`${cardInteractiveClass} p-5`}>
                  <p className="text-sm font-semibold text-blue-300">
                    特色 {index + 1}
                  </p>
                  <p className="mt-2 text-base font-medium leading-7 text-gray-100">
                    {item}
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
