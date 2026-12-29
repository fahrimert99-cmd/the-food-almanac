// Sahne 48 — diyabet ilaçları: ilaç kutusu solda, başlık ve maddeler sağda.
import React from "react";
import { BaslikBlok, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        {/* ölçüm cihazı tuşlarındaki sahte işaretler: alt yazılar örtülür, tuşlar temiz çizilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M 603 628 L 628 645 L 665 670 L 712 684 L 700 704 L 668 706 L 634 697 L 608 674 Z" fill="#F1F1EC" stroke="#F1F1EC" strokeWidth={8} strokeLinejoin="round" />
          <g fill="#A9ADAE" stroke="#2B2825" strokeWidth={4}>
            <ellipse cx={628} cy={615} rx={17} ry={25} transform="rotate(14 628 615)" />
            <ellipse cx={672} cy={640} rx={28} ry={25} />
            <ellipse cx={720} cy={661} rx={25} ry={18} transform="rotate(14 720 661)" />
          </g>
        </svg>
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
      <BaslikBlok t={t} bas={K(0, "diabetes")} satirlar={m.baslik!.satirlar} x={1140} y={230} boyut={110} />
      <Liste t={t} x={1140} y={470} aralik={110} boyut={38} isaret="nokta" genislik={740} ogeler={[
        { bas: K(0, "insulin"), metin: "INSULIN", renk: RENK.altin },
        { bas: K(0, "pills"), metin: "PILLS THAT RAISE INSULIN", renk: RENK.altin },
        { bas: K(0, "sulfonylureas"), metin: "SUCH AS SULFONYLUREAS", renk: RENK.altin },
        { bas: K(1, "Skipping meals"), metin: "SKIPPED MEALS: LOW SUGAR", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S48;
