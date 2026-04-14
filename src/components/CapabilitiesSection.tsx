import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  cardGapClass,
  cardInteractiveClass,
  sectionContentSpacingClass,
  sectionPaddingClass,
} from "@/components/ui/styles";

const capabilities = [
  "設備與儀器資料串接",
  "IoT 工業數據整合",
  "條碼 / MES / ERP 整合",
  "製程追溯系統設計",
  "客製化工業軟體開發",
];

function CheckIcon() {
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-blue-500/40 bg-blue-500/10 text-blue-300">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          d="m5 12 4 4L19 7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function CapabilitiesSection() {
  return (
    <section className="bg-white">
      <Container className={sectionPaddingClass}>
        <SectionHeading title="核心技術能力" tone="dark" />

        <ul
          className={`${sectionContentSpacingClass} grid grid-cols-1 ${cardGapClass} sm:grid-cols-2`}
        >
          {capabilities.map((item) => (
            <li
              key={item}
              className={`flex items-center gap-3 px-4 py-4 text-gray-800 ${cardInteractiveClass}`}
            >
              <CheckIcon />
              <span className="text-base font-medium leading-7">{item}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
