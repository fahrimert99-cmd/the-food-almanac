// Sahne 33 — dokuz aylık denemede tansiyon net değişmedi; ilaca devam.
import React from "react";
import { pop, BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// zamanlı hap (x,y = merkez)
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string }> = ({ t, bas, metin, x, y, renk = RENK.altin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "please don't count");
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [30, 17, 1860], [80, 45, 1760])}>
        {/* manşondaki sahte yazılı etiket kapatılır */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="574,694 611,687 618,714 582,722" fill="#8b94a3" />
          <polygon points="584,662 626,635 679,713 638,741" fill="#E6E6E1" stroke="#25252a" strokeWidth={4} strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={K(0, "blood pressure")} capa={[330, 800]} renk={RENK.altin} konum={[320, 910]} metin="BLOOD PRESSURE CUFF" bitis={t2 - 0.3} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={900} />
      <BaslikBlok t={t} bas={K(0, "nine month")} satirlar={["9-MONTH", "TRIAL"]} x={1180} y={260} boyut={100} bitis={t2 - 0.3} />
      <div style={{ opacity: sol(t, t2 - 0.3) }}>
        <ZHap t={t} bas={K(0, "did not clearly change")} metin="NO CLEAR CHANGE" x={1400} y={540} />
      </div>
      <Liste t={t} x={1100} y={360} aralik={130} boyut={42} genislik={760} isaret="nokta" ogeler={[
        { bas: t2, metin: "Not a blood pressure treatment", renk: RENK.mercan },
        { bas: K(1, "keep taking"), metin: "Keep taking your prescriptions", renk: RENK.yesil },
      ]} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S33;
