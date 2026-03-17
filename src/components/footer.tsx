import { FOOTER } from "@/lib/constants";

export const Footer = () => {
  return (
    <footer
      className="bg-text-primary px-6 py-16"
      role="contentinfo"
      aria-label="フッター"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* ロゴ & SNS */}
          <div>
            <p className="text-xl font-bold text-surface">
              {FOOTER.companyName}
            </p>
            <p className="mt-3 text-sm text-surface/60">
              中小企業の業務を、AIで変える。
            </p>

            {/* SNSアイコン */}
            <div
              className="mt-6 flex gap-4"
              role="list"
              aria-label="SNSリンク"
            >
              {/* X (Twitter) */}
              <a
                href="#"
                className="text-surface/50 transition-colors hover:text-surface"
                aria-label="X (Twitter)"
                role="listitem"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="#"
                className="text-surface/50 transition-colors hover:text-surface"
                aria-label="Facebook"
                role="listitem"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="#"
                className="text-surface/50 transition-colors hover:text-surface"
                aria-label="LinkedIn"
                role="listitem"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* プロダクトリンク */}
          <nav aria-label="プロダクトリンク">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-surface/80">
              プロダクト
            </h3>
            <ul className="mt-4 space-y-3" role="list">
              {FOOTER.links.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-surface/50 transition-colors hover:text-surface"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* サポートリンク */}
          <nav aria-label="サポートリンク">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-surface/80">
              サポート
            </h3>
            <ul className="mt-4 space-y-3" role="list">
              {FOOTER.links.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-surface/50 transition-colors hover:text-surface"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* 法的リンク */}
          <nav aria-label="法的情報リンク">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-surface/80">
              法的情報
            </h3>
            <ul className="mt-4 space-y-3" role="list">
              {FOOTER.links.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-surface/50 transition-colors hover:text-surface"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* コピーライト */}
        <div className="mt-12 border-t border-surface/10 pt-8 text-center">
          <p className="text-sm text-surface/40">{FOOTER.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
