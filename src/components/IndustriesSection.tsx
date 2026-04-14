import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  cardGapClass,
  cardInteractiveClass,
  sectionContentSpacingClass,
  sectionPaddingClass,
} from "@/components/ui/styles";

const industries = [
  "SMT / 電子製造",
  "精密加工",
  "食品製造",
  "品質檢測實驗室",
  "自動化產線",
];

function IndustryIcon() {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/40 bg-blue-500/10 text-blue-300 transition-colors duration-200 group-hover:border-blue-400 group-hover:bg-blue-500/20">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path
          d="M4 14V6h16v8M2 18h20M6 18v-2m4 2v-3m4 3v-2m4 2v-4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function IndustriesSection() {
  return (
    <section className="bg-gray-50">
      <Container className={sectionPaddingClass}>
        <SectionHeading title="適用產業與應用場景" tone="dark" />

        <div
          className={`${sectionContentSpacingClass} grid grid-cols-1 ${cardGapClass} sm:grid-cols-2 lg:grid-cols-3`}
        >
          {industries.map((industry) => (
            <article key={industry} className={`group ${cardInteractiveClass} p-5`}>
              <IndustryIcon />
              <p className="mt-4 text-base font-medium leading-7 text-gray-800">
                {industry}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
