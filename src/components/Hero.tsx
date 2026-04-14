import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="bg-gray-50">
      <Container
        className="grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:py-28"
      >
        <div className="text-center lg:text-left">
          <p className="inline-flex rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-medium tracking-wide text-blue-600">
            INDUSTRIAL DATA CONNECTIVITY
          </p>

          <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl">
            打通設備與儀器數據
            <br />
            建立可視化管理能力
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 lg:mx-0 lg:text-lg">
            讓工廠現場資訊真正連得起來、看得清楚、管得有效
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <ButtonLink
              href="/contact"
              size="lg"
              className="w-full shadow-md shadow-blue-900/20 sm:w-auto"
            >
              聯絡我們
            </ButtonLink>
            <ButtonLink
              href="/solutions"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              了解解決方案
            </ButtonLink>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl lg:max-w-none">
          <div className="rounded-2xl border border-gray-300 bg-white/90 p-6 shadow-sm">
            <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-5">
              <div className="mb-5 flex items-center justify-between">
                <div className="text-xs font-semibold tracking-wide text-blue-700">
                  SMART FACTORY PLACEHOLDER
                </div>
                <div className="h-2.5 w-2.5 rounded-full bg-blue-500" />
              </div>

              <div className="space-y-4">
                <div className="h-12 rounded-lg border border-blue-200 bg-white" />
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-16 rounded-lg border border-blue-200 bg-white" />
                  <div className="h-16 rounded-lg border border-blue-300 bg-blue-100/60" />
                  <div className="h-16 rounded-lg border border-blue-200 bg-white" />
                </div>
                <div className="h-24 rounded-lg border border-blue-200 bg-white" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-gray-300 bg-white p-3">
                <div className="h-2 w-16 rounded bg-gray-300" />
                <div className="mt-2 h-2 w-10 rounded bg-gray-200" />
              </div>
              <div className="rounded-lg border border-gray-300 bg-white p-3">
                <div className="h-2 w-14 rounded bg-gray-300" />
                <div className="mt-2 h-2 w-8 rounded bg-gray-200" />
              </div>
              <div className="rounded-lg border border-gray-300 bg-white p-3">
                <div className="h-2 w-12 rounded bg-gray-300" />
                <div className="mt-2 h-2 w-9 rounded bg-gray-200" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
