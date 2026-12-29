// Sahne 45 — evde kızartılmış hindi: sağdaki salam dilimleri örtülür, pembe kesit beyaz ete çevrilir.
import React from "react";
import { BaslikBlok, Kamera, Liste, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIt = K(1, "It avoids");
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [10, 30, 1860], [50, 60, 1760])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g style={{ mixBlendMode: "screen" }} fill="#D8C49C" opacity={0.75}>
            <ellipse cx={723} cy={560} rx={108} ry={132} transform="rotate(35 723 560)" />
            <ellipse cx={534} cy={752} rx={84} ry={40} transform="rotate(12 534 752)" />
          </g>
        </svg>
        {/* salam dilimleri: tek parça, kenarı yumuşak kâğıt örtü */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d="M975,-80 L975,440 L884,520 L880,1180 L2100,1180 L2100,-80 Z" fill={kagit(1)} style={{ filter: "blur(9px)" }} />
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "roast your own")} satirlar={["ROAST YOUR", "OWN"]} x={1100} y={250} boyut={128} />
      <Liste t={t} x={1100} y={540} aralik={104} boyut={40} isaret="onay" ogeler={[
        { bas: K(0, "chicken or turkey"), metin: "CHICKEN OR TURKEY BREAST", bitis: tIt - 0.25 },
        { bas: K(0, "without heavy salt"), metin: "NO HEAVY SALT OR BRINE", bitis: tIt - 0.25 },
        { bas: K(0, "slice it thin"), metin: "SLICE IT THIN", bitis: tIt - 0.25 },
      ]} />
      <Liste t={t} x={1100} y={540} aralik={104} boyut={44} isaret="onay" ogeler={[
        { bas: K(1, "added nitrite"), metin: "NO ADDED NITRITE", renk: RENK.koyuYesil },
        { bas: K(1, "cuts sodium"), metin: "MUCH LESS SODIUM", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S45;
