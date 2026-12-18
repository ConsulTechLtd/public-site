import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { loadProfile, loadSite } from "@/lib/content";

/**
 * OpenGraph / Twitter share image, generated at build time from the brand
 * (ADR 0003 deferral list: "generated from the logo in Task 6").
 *
 * Font sources are vendored TTFs (satori needs TTF/OTF; the site's webfont
 * woff2 files are not guaranteed to be accepted). Licences live alongside
 * in app/fonts/glacial-indifference/LICENSE and the Montserrat OFL notice
 * in app/fonts/OG-FONTS.md.
 */

export const alt = "Consul Tech Ltd: technical consultancy, Manchester UK";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// output: "export" requires route handlers to declare themselves static;
// this image depends only on build-time data, so force-static is honest.
export const dynamic = "force-static";

const NAVY = "#050D3E";
const GOLD = "#AF904D";

export default async function OpenGraphImage() {
  const [glacialBold, montserratRegular, logoSvg] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/GlacialIndifference-Bold.ttf")),
    readFile(join(process.cwd(), "app/fonts/Montserrat-Regular.ttf")),
    readFile(join(process.cwd(), "public/brand/logo.svg")),
  ]);

  const site = loadSite();
  const profile = loadProfile();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: NAVY,
        padding: "72px 80px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`}
          width={104}
          height={104}
          alt=""
        />
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            fontFamily: "Glacial Indifference",
            color: "#FFFFFF",
            letterSpacing: -1,
          }}
        >
          {site.company.name}
        </div>
      </div>
      <div
        style={{
          marginTop: 32,
          width: 120,
          height: 6,
          borderRadius: 3,
          backgroundColor: GOLD,
        }}
      />
      <div
        style={{
          marginTop: 32,
          width: 940,
          fontSize: 34,
          lineHeight: 1.45,
          fontFamily: "Montserrat",
          color: "rgba(255, 255, 255, 0.85)",
        }}
      >
        {profile.tagline}
      </div>
      <div
        style={{
          marginTop: "auto",
          fontSize: 28,
          fontFamily: "Montserrat",
          color: GOLD,
        }}
      >
        consultechltd.co.uk
      </div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Glacial Indifference",
          data: glacialBold,
          weight: 700,
          style: "normal",
        },
        {
          name: "Montserrat",
          data: montserratRegular,
          weight: 400,
          style: "normal",
        },
      ],
    },
  );
}
