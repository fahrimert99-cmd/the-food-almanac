// Sahne 25 — yaşlılar ne olacak? Kâse sağda; gazetedeki sahte yazılar kâğıtla örtülür.
import React from "react";
import { BaslikBlok, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [150, 70, 1700], [190, 100, 1620])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs><filter id="yama25" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="12" /></filter></defs>
          <path filter="url(#yama25)" d="M-60,-60 H1215 V360 L1150,425 L1070,445 L975,485 L915,565 V700 L935,775 L880,820 L780,930 L740,1140 H-60 Z" fill="#F3F3EC" />
          {/* kâse kenarına kadar keskin ikinci yama */}
          <path d="M860,430 L1140,400 V469 L1100,479 L1060,492 L1020,513 L990,537 L969,564 L955,590 L951,615 L952,636 L957,662 L964,690 L974,714 L985,739 L1000,766 L1019,794 L1040,819 L1060,841 L1082,860 L1000,875 L860,850 Z" fill="#F3F3EC" />
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "older adults")} satirlar={["OLDER", "ADULTS?"]} x={120} y={300} boyut={140} />
      <Not t={t} bas={K(1, "one study")} metin="One study looked at them directly" x={124} y={580} boyut={38} genislik={720} />
      <VurguRozet t={t} bas={K(1, "small one")} vurgu="SMALL" x={300} y={670} genislik={360} boyut={88} />
    </>
  );
};

export default S25;
