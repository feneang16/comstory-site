import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  cardGapClass,
  sectionContentSpacingClass,
  sectionPaddingClass,
} from "@/components/ui/styles";

const painPoints = [
  "設備資料分散，無法整合",
  "人工抄寫數據容易出錯",
  "生產異常無法即時發現",
  "品質追溯困難",
  "舊設備無法接入系統",
  "報表與現場不同步",
];

function PainIcon() {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/40 bg-blue-500/10 text-blue-300">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M4 7h16M4 12h10M4 17h7" strokeLinecap="round" />
        <circle cx="18" cy="12" r="3" />
      </svg>
    </span>
  );
}

export function PainPointsSection() {
  return (
    <section className="bg-white">
      <Container className={sectionPaddingClass}>
        <SectionHeading
          title="您遇到的問題，其實都來自「數據沒有連通」"
          tone="dark"
        />

        <div
          className={`${sectionContentSpacingClass} grid grid-cols-1 ${cardGapClass} sm:grid-cols-2 lg:grid-cols-3`}
        >
          {painPoints.map((item) => (
            <Card key={item}>
              <PainIcon />
              <p className="mt-4 text-base font-medium leading-7 text-gray-800">
                {item}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
