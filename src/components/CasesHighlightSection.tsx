import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  cardGapClass,
  sectionContentSpacingClass,
  sectionPaddingClass,
} from "@/components/ui/styles";

const caseStudies = [
  {
    title: "電子製造產線數據整合",
    problem: "資料分散，無法即時監控",
    solution: "導入設備數據整合系統",
    result: "生產效率提升",
    highlight: "20%",
  },
  {
    title: "精密儀器數據自動化",
    problem: "人工記錄容易錯誤",
    solution: "即時資料擷取系統",
    result: "錯誤率下降",
    highlight: "80%",
  },
  {
    title: "舊設備數位化升級",
    problem: "舊設備無法連網",
    solution: "IoT gateway 整合",
    result: "成功數位化產線",
  },
];

export function CasesHighlightSection() {
  return (
    <section className="bg-white">
      <Container className={sectionPaddingClass}>
        <SectionHeading
          title="成功案例與導入成果"
          description="以可量化成果建立企業信任，協助工廠從資料斷點走向穩定數位化。"
          tone="dark"
        />

        <div
          className={`${sectionContentSpacingClass} grid grid-cols-1 ${cardGapClass} sm:grid-cols-2 lg:grid-cols-3`}
        >
          {caseStudies.map((item) => (
            <Card key={item.title}>
              <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>

              <dl className="mt-5 space-y-4 text-sm leading-6 text-gray-600">
                <div>
                  <dt className="text-blue-600">問題</dt>
                  <dd>{item.problem}</dd>
                </div>
                <div>
                  <dt className="text-blue-600">解法</dt>
                  <dd>{item.solution}</dd>
                </div>
                <div>
                  <dt className="text-blue-600">成果</dt>
                  <dd className="flex flex-wrap items-end gap-2">
                    <span>{item.result}</span>
                    {item.highlight ? (
                      <span className="text-3xl font-extrabold leading-none tracking-tight text-blue-600">
                        {item.highlight}
                      </span>
                    ) : null}
                  </dd>
                </div>
              </dl>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
