import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  cardBaseClass,
  sectionContentSpacingClass,
  sectionPaddingClass,
} from "@/components/ui/styles";

export default function ContactPage() {
  return (
    <div className="min-h-full bg-[#0f172a] text-white">
      <Header />

      <main className="flex-1">
        <section className="bg-[#0f172a]">
          <Container className={`flex justify-center ${sectionPaddingClass}`}>
            <div className={`w-full max-w-2xl p-6 sm:p-8 ${cardBaseClass}`}>
              <SectionHeading
                title="聯絡我們"
                description="歡迎留下需求資訊，我們將盡快與您聯繫。"
              />

              <form className={`${sectionContentSpacingClass} space-y-5`}>
                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-sm font-medium text-gray-200"
                  >
                    公司名稱
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    className="mt-2 w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-3 text-sm text-gray-100 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none"
                    placeholder="請輸入公司名稱"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactPerson"
                    className="block text-sm font-medium text-gray-200"
                  >
                    聯絡人
                  </label>
                  <input
                    id="contactPerson"
                    name="contactPerson"
                    type="text"
                    className="mt-2 w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-3 text-sm text-gray-100 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none"
                    placeholder="請輸入聯絡人姓名"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-200"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="mt-2 w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-3 text-sm text-gray-100 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none"
                    placeholder="you@company.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-200"
                  >
                    電話
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="mt-2 w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-3 text-sm text-gray-100 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none"
                    placeholder="請輸入聯絡電話"
                  />
                </div>

                <div>
                  <label
                    htmlFor="requirement"
                    className="block text-sm font-medium text-gray-200"
                  >
                    需求說明
                  </label>
                  <textarea
                    id="requirement"
                    name="requirement"
                    rows={5}
                    className="mt-2 w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-3 text-sm text-gray-100 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none"
                    placeholder="請描述您的需求與目前情境"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  送出需求
                </Button>
              </form>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
