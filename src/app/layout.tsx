import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Avazent | Nuclear energy",
  description:
    "Beyond advisory. Focused on outcomes. Strategy and execution support for nuclear programmes, projects, and investment decisions.",
  openGraph: {
    title: "Avazent | Nuclear energy",
    description:
      "Beyond advisory. Focused on outcomes. Strategy and execution support for nuclear programmes, projects, and investment decisions.",
    url: "https://www.avazent.com/",
    siteName: "Avazent",
    images: [{ url: "https://www.avazent.com/images/og.jpg", width: 1200, height: 630 }],
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-WZJPPX');
          `}
        </Script>

        {/* Google CX Agent Studio Web Widget Styles */}
        <link
          rel="stylesheet"
          href="https://www.gstatic.com/chat-messenger/sdk/prod/v1.16/themes/chat-messenger-default.css"
        />
        <link
          rel="stylesheet"
          href="https://www.gstatic.com/chat-messenger/sdk/prod/v1.16/themes/chat-messenger-layout.css"
        />

        {/* Animationer och responsiv design för Ava */}
        <style>{`
          @keyframes avaFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }
          @keyframes avaBlink {
            0%, 92%, 100% { transform: scaleY(1); }
            96% { transform: scaleY(0.1); }
          }
          @keyframes avaWave {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-18deg); }
            75% { transform: rotate(18deg); }
          }
          #ava-launcher {
            position: fixed;
            bottom: 24px;
            right: 24px;
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            background: transparent;
            border: none;
            padding: 0;
            animation: avaFloat 3.2s ease-in-out infinite;
          }
          #ava-launcher:hover {
            transform: scale(1.06);
          }
          .ava-tooltip {
            background: rgba(17, 24, 39, 0.92);
            color: #ffffff;
            padding: 8px 14px;
            border-radius: 999px;
            font-size: 13px;
            font-weight: 600;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
            border: 1px solid rgba(255, 255, 255, 0.15);
            white-space: nowrap;
            backdrop-filter: blur(8px);
          }
          .ava-bot-circle {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: linear-gradient(135deg, #1e293b, #0f172a);
            border: 2px solid #38bdf8;
            box-shadow: 0 8px 24px rgba(56, 189, 248, 0.35);
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .ava-eye {
            transform-origin: center;
            animation: avaBlink 4s infinite;
          }
          .ava-antenna {
            transform-origin: 32px 14px;
            animation: avaWave 2.5s ease-in-out infinite;
          }

          #ava-widget-wrapper {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 9999;
          }

          /* Mobilanpassning - styr hela bubblan och fönstret */
          @media (max-width: 640px) {
            #ava-widget-wrapper {
              position: fixed;
              bottom: 16px;
              right: 16px;
              z-index: 9999;
            }
            chat-messenger-chat-bubble {
              --chat-messenger-window-height: 60dvh !important;
              --chat-messenger-window-max-height: 440px !important;
              --chat-messenger-window-width: min(340px, calc(100vw - 32px)) !important;
            }
            chat-messenger-container {
              height: 60dvh !important;
              max-height: 440px !important;
              width: min(340px, calc(100vw - 32px)) !important;
            }
            #ava-launcher {
              bottom: 16px;
              right: 16px;
            }
            .ava-tooltip {
              display: none;
            }
            .ava-bot-circle {
              width: 52px;
              height: 52px;
            }
          }
        `}</style>
      </head>
      <body className={openSans.className}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WZJPPX"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {children}

        {/* Egen animerad Ava-bot som öppnar/stänger chatten */}
        <button id="ava-launcher" aria-label="Chat with Ava">
          <span className="ava-tooltip">Chat with Ava</span>
          <div className="ava-bot-circle">
            <svg width="36" height="36" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Antenn */}
              <g className="ava-antenna">
                <line x1="32" y1="14" x2="32" y2="6" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
                <circle cx="32" cy="5" r="3.5" fill="#7dd3fc" />
              </g>
              {/* Huvud */}
              <rect x="14" y="16" width="36" height="30" rx="12" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.5" />
              {/* Skärm/Ansikte */}
              <rect x="20" y="23" width="24" height="16" rx="7" fill="#0f172a" />
              {/* Ögon som blinkar */}
              <ellipse className="ava-eye" cx="27" cy="30" rx="2.8" ry="3.4" fill="#38bdf8" />
              <ellipse className="ava-eye" cx="37" cy="30" rx="2.8" ry="3.4" fill="#38bdf8" />
              {/* Litet leende */}
              <path d="M28 35.5C29.5 37 34.5 37 36 35.5" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
              {/* Öron / sidor */}
              <rect x="9" y="26" width="5" height="10" rx="2.5" fill="#38bdf8" />
              <rect x="50" y="26" width="5" height="10" rx="2.5" fill="#38bdf8" />
            </svg>
          </div>
        </button>

        {/* Google CX Agent Studio Web Widget (Ava) */}
        <Script
          src="https://www.gstatic.com/chat-messenger/sdk/prod/v1.16/chat-messenger.js"
          strategy="afterInteractive"
        />
        <Script id="ava-chat-init" strategy="afterInteractive">
          {`
            window.addEventListener("chat-messenger-loaded", () => {
              chatSdk.registerContext(
                chatSdk.prebuilts.ces.createContext({
                  deploymentName: "projects/2966850925/locations/eu/apps/39ef2038-b604-4c49-ac59-0d170b49b8d2/deployments/f6ff515a-03ae-4a2a-874e-6dec0a61d04c",
                  tokenBroker: {
                    enableTokenBroker: true,
                    enableRecaptcha: false
                  }
                }),
              );
            });

            document.addEventListener("click", (e) => {
              const btn = e.target.closest("#ava-launcher");
              if (!btn) return;
              const bubble = document.querySelector("chat-messenger-chat-bubble");
              if (bubble) {
                const innerBtn = bubble.shadowRoot?.querySelector("button");
                if (innerBtn) innerBtn.click();
              }
            });
          `}
        </Script>

        <div
          id="ava-widget-wrapper"
          dangerouslySetInnerHTML={{
            __html: `
              <chat-messenger url-allowlist="*" color-scheme="dark">
                <chat-messenger-chat-bubble chat-title="Ava">
                  <chat-messenger-container
                    chat-title="Ava"
                    chat-title-icon="https://gstatic.com/dialogflow-console/common/assets/ccai-favicons/conversational_agents.png"
                    enable-file-upload
                    enable-audio-input
                  >
                    <chat-reset-session-button
                      slot="titlebar-actions"
                      title-text="Start new chat"
                    ></chat-reset-session-button>
                    <chat-toggle-dialog-button
                      slot="titlebar-actions"
                      title-text-expanded="Collapse"
                      title-text-collapsed="Expand"
                    ></chat-toggle-dialog-button>
                    <chat-messenger-close-button
                      slot="titlebar-actions"
                      title-text="Close"
                    ></chat-messenger-close-button>
                  </chat-messenger-container>
                </chat-messenger-chat-bubble>
              </chat-messenger>
            `,
          }}
        />
      </body>
    </html>
  );
}
