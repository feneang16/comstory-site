import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  cardGapClass,
  cardInteractiveClass,
  sectionContentSpacingClass,
  sectionPaddingClass,
} from "@/components/ui/styles";

const solutions = [
  {
    title: "設備數據連通整合",
    description: "串接不同品牌與通訊協議設備，建立一致且可用的數據流。",
  },
  {
    title: "精密儀器資料擷取",
    description: "將量測與檢測儀器資料自動化收集，降低人工整理成本。",
  },
  {
    title: "製程監控與品質追溯",
    description: "關鍵製程參數即時監控，快速回溯品質事件與根因。",
  },
  {
    title: "工廠數據可視化",
    description: "以看板與指標呈現現場狀態，讓管理決策更快更準。",
  },
  {
    title: "舊設備升級整合",
    description: "透過邊緣接入與轉換機制，讓既有設備也能納入系統。",
  },
  {
    title: "客製化工業軟體",
    description: "依據場域需求打造系統流程，兼顧落地速度與可維運性。",
  },
];

export default function SolutionsPage() {
  return (
    <div className="min-h-full bg-[#0f172a] text-white">
      <Header />
      <main className="flex-1">
        <section className="bg-gray-50">
          <Container className={sectionPaddingClass}>
            <SectionHeading title="解決方案" tone="dark" />
            <div
              className={`${sectionContentSpacingClass} grid grid-cols-1 ${cardGapClass} sm:grid-cols-2 lg:grid-cols-3`}
            >
              {solutions.map((solution) => (
                <Link
                  key={solution.title}
                  href="#"
                  className={`block p-6 ${cardInteractiveClass}`}
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    {solution.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {solution.description}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
