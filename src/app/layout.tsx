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

        {/* Animationer och responsiv modal för Ava */}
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
          @keyframes avaTwinkle {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(0.75); }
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
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }
          .ava-sparkle {
            display: inline-block;
            animation: avaTwinkle 2s ease-in-out infinite;
          }
          .ava-bot-circle {
            position: relative;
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

          /* Växla mellan bot-ikon och kryss-ikon när chatten är öppen */
          #ava-launcher .ava-icon-close {
            display: none;
          }
          #ava-launcher.is-open .ava-icon-bot,
          #ava-launcher.is-open .ava-tooltip {
            display: none !important;
          }
          #ava-launcher.is-open .ava-icon-close {
            display: block;
          }
          #ava-launcher.is-open {
            animation: none;
          }
          #ava-launcher.is-open .ava-bot-circle {
            border-color: rgba(255, 255, 255, 0.35);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
          }

          /* Vår egen responsiva modal med flexbox (ingen overlap!) */
          #ava-chat-modal {
            position: fixed;
            bottom: 96px;
            right: 24px;
            width: 380px;
            height: 580px;
            max-height: calc(100dvh - 120px);
            z-index: 9999;
            border-radius: 18px;
            overflow: hidden;
            box-shadow: 0 18px 48px rgba(0, 0, 0, 0.55);
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: #141414;
            display: none;
            flex-direction: column;
          }
          #ava-chat-modal.open {
            display: flex;
          }

          /* Egen rubriklist på mobil så krysset aldrig täcker chatten */
          #ava-mobile-header {
            display: none;
          }

          #ava-chat-body {
            flex: 1;
            min-height: 0;
            width: 100%;
          }
          #ava-chat-body chat-messenger,
          #ava-chat-body chat-messenger-container {
            display: block;
            width: 100%;
            height: 100%;
          }

          /* Mobilanpassning */
          @media (max-width: 640px) {
            #ava-launcher {
              bottom: 20px;
              right: 14px;
              gap: 8px;
            }
            #ava-launcher.is-open {
              display: none !important;
            }
            .ava-tooltip {
              font-size: 12px;
              padding: 6px 12px;
            }
            .ava-bot-circle {
              width: 50px;
              height: 50px;
            }
            #ava-chat-modal {
              top: 0;
              right: 0;
              left: 0;
              bottom: auto;
              width: 100%;
              height: 100dvh;
              max-height: 100dvh;
              border-radius: 0;
              border: none;
            }
            #ava-mobile-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              height: 46px;
              padding: 0 14px;
              background: #0f172a;
              border-bottom: 1px solid rgba(255, 255, 255, 0.12);
              color: #ffffff;
              font-size: 15px;
              font-weight: 600;
              flex-shrink: 0;
            }
            #ava-mobile-close {
              width: 32px;
              height: 32px;
              border-radius: 50%;
              border: 1px solid rgba(255, 255, 255, 0.25);
              background: rgba(255, 255, 255, 0.08);
              color: #ffffff;
              font-size: 20px;
              line-height: 1;
              display: flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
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
          <span className="ava-tooltip">
            Chat with Ava
            <svg className="ava-sparkle" width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L13.8 8.2L20 10L13.8 11.8L12 18L10.2 11.8L4 10L10.2 8.2L12 2Z" fill="#fde047" />
              <path d="M19 14L19.9 17.1L23 18L19.9 18.9L19 22L18.1 18.9L15 18L18.1 17.1L19 14Z" fill="#fbbf24" />
            </svg>
          </span>
          <div className="ava-bot-circle">
            <svg className="ava-icon-bot" width="34" height="34" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g className="ava-antenna">
                <line x1="32" y1="14" x2="32" y2="6" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
                <circle cx="32" cy="5" r="3.5" fill="#7dd3fc" />
              </g>
              <rect x="14" y="16" width="36" height="30" rx="12" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.5" />
              <rect x="20" y="23" width="24" height="16" rx="7" fill="#0f172a" />
              <ellipse className="ava-eye" cx="27" cy="30" rx="2.8" ry="3.4" fill="#38bdf8" />
              <ellipse className="ava-eye" cx="37" cy="30" rx="2.8" ry="3.4" fill="#38bdf8" />
              <path d="M28 35.5C29.5 37 34.5 37 36 35.5" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
              <rect x="9" y="26" width="5" height="10" rx="2.5" fill="#38bdf8" />
              <rect x="50" y="26" width="5" height="10" rx="2.5" fill="#38bdf8" />
            </svg>
            <svg className="ava-icon-close" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </button>

        {/* Egen modal som håller Googles chattfönster */}
        <div id="ava-chat-modal">
          <div id="ava-mobile-header">
            <span>Ava</span>
            <button id="ava-mobile-close" aria-label="Close chat">&times;</button>
          </div>
          <div
            id="ava-chat-body"
            dangerouslySetInnerHTML={{
              __html: `
                <chat-messenger url-allowlist="*" color-scheme="dark">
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
                  </chat-messenger-container>
                </chat-messenger>
              `,
            }}
          />
        </div>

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

            function syncMobileViewportHeight() {
              const modal = document.getElementById("ava-chat-modal");
              if (!modal) return;
              if (window.innerWidth <= 640 && window.visualViewport) {
                modal.style.height = Math.round(window.visualViewport.height) + "px";
                modal.style.maxHeight = Math.round(window.visualViewport.height) + "px";
                modal.style.top = Math.round(window.visualViewport.offsetTop) + "px";
              } else {
                modal.style.height = "";
                modal.style.maxHeight = "";
                modal.style.top = "";
              }
            }

            if (window.visualViewport) {
              window.visualViewport.addEventListener("resize", syncMobileViewportHeight);
              window.visualViewport.addEventListener("scroll", syncMobileViewportHeight);
            }

            document.addEventListener("click", (e) => {
              const launcher = e.target.closest("#ava-launcher");
              const mobileClose = e.target.closest("#ava-mobile-close");
              const modal = document.getElementById("ava-chat-modal");
              const btn = document.getElementById("ava-launcher");
              if (!modal || !btn) return;

              if (launcher) {
                const isOpen = modal.classList.toggle("open");
                btn.classList.toggle("is-open", isOpen);
                btn.setAttribute("aria-label", isOpen ? "Close chat" : "Chat with Ava");
                if (isOpen) syncMobileViewportHeight();
              } else if (mobileClose) {
                modal.classList.remove("open");
                btn.classList.remove("is-open");
                btn.setAttribute("aria-label", "Chat with Ava");
              }
            });
          `}
        </Script>
      </body>
    </html>
  );
}
