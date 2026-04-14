import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  cardGapClass,
  sectionContentSpacingClass,
  sectionPaddingClass,
} from "@/components/ui/styles";

const cases = [
  {
    title: "電子製造產線數據整合",
    summary: "整合設備資料流，讓現場狀態可以即時監控。",
    outcome: "生產效率提升 20%",
  },
  {
    title: "精密儀器數據自動化",
    summary: "導入自動擷取機制，降低人工紀錄與轉錄負擔。",
    outcome: "錯誤率下降 80%",
  },
  {
    title: "舊設備數位化升級",
    summary: "透過 IoT gateway 讓舊設備可納入管理平台。",
    outcome: "成功數位化產線",
  },
];

export default function CasesPage() {
  return (
    <div className="min-h-full bg-[#0f172a] text-white">
      <Header />
      <main className="flex-1">
        <section className="bg-white">
          <Container className={sectionPaddingClass}>
            <SectionHeading title="成功案例" tone="dark" />
            <div
              className={`${sectionContentSpacingClass} grid grid-cols-1 ${cardGapClass} md:grid-cols-2 lg:grid-cols-3`}
            >
              {cases.map((item) => (
                <Card key={item.title}>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {item.summary}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-blue-600">
                    {item.outcome}
                  </p>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
