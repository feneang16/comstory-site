import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardBaseClass, sectionPaddingClass } from "@/components/ui/styles";

export function CTASection() {
  return (
    <section className="bg-[#0f172a]">
      <Container className={sectionPaddingClass}>
        <div className={`${cardBaseClass} px-6 py-10 text-white sm:px-8 sm:py-12`}>
          <SectionHeading
            title="先從設備與數據打通開始"
            description="歡迎與資治資訊討論您的現場整合需求，我們將協助您評估最適合的導入方式。"
          />
          <div className="mt-8">
            <ButtonLink href="/contact" size="lg">
              聯絡我們
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
