import Link from "next/link";
import { Container } from "@/components/ui/Container";

const navItems = [
  { label: "首頁", href: "/" },
  { label: "解決方案", href: "/solutions" },
  { label: "產業應用", href: "/industries" },
  { label: "成功案例", href: "/cases" },
  { label: "關於我們", href: "/about" },
  { label: "聯絡我們", href: "/contact" },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-[#0f172a] text-white">
      <Container className="py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="text-lg font-semibold tracking-wide">資治資訊</h3>
            <p className="mt-3 max-w-xs text-sm leading-6 text-gray-300">
              協助企業整合工業現場數據，打造可視化且可管理的營運流程。
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-200">導覽</h4>
            <nav className="mt-3 grid grid-cols-2 gap-2 text-sm text-gray-300">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-blue-300"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-200">聯絡資訊</h4>
            <div className="mt-3 space-y-2 text-sm text-gray-300">
              <p>Email：placeholder@comstory.tw</p>
              <p>電話：+886-2-1234-5678</p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-5 text-xs text-gray-400">
          © 2026 資治資訊
        </div>
      </Container>
    </footer>
  );
}
