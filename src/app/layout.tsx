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
          `}
        </Script>
        <div
          style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 9999 }}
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
