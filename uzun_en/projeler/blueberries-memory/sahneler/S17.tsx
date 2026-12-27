import React from "react";
import { Etiket, Hap, Ikon, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Sahne 17 — iki iş arasında geçiş; yürüme/denge değişmedi; sektör desteği.
const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tF = K(2, "A blueberry industry council");
  const aF = eout(ilerle(t, tF, 0.5));
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [110, 50, 1700])}>
        {/* kartlardaki bozuk harfler kart rengiyle örtülür */}
        <div style={{ position: "absolute", left: 503, top: 280, width: 41, height: 77, background: "#CFE0C6", borderRadius: 8 }} />
        <div style={{ position: "absolute", left: 868, top: 702, width: 54, height: 72, background: "#F6EADC", borderRadius: 8 }} />
        <Etiket t={t} bas={K(0, "switching")} capa={[760, 450]} konum={[760, 210]} metin="TASK SWITCHING" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <div style={{ position: "absolute", left: 120, top: 470, opacity: eout(ilerle(t, K(0, "more smoothly"), 0.4)) }}>
        <Hap metin="SMOOTHER" renk={RENK.yesil} boyut={34} />
      </div>
      <Ikon t={t} bas={K(0, "more smoothly") + 0.2} ad="onay" x={250} y={600} boyut={80} />
      {[["WALKING", K(1, "Walking"), 690], ["BALANCE", K(1, "balance"), 830]].map(([m, b, y]) => (
        <React.Fragment key={m as string}>
          <div style={{ position: "absolute", left: 1595, top: (y as number) - 34, opacity: eout(ilerle(t, b as number, 0.4)) }}>
            <Hap metin={m as string} renk={RENK.mercan} />
          </div>
          <Ikon t={t} bas={K(1, "not improve")} ad="carpi" x={1868} y={y as number} boyut={64} zemin={RENK.mercan} />
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 960, top: 898, transform: `translate(-50%, ${(1 - aF) * 14}px)`, opacity: aF }}>
        <Hap metin="FUNDED IN PART BY A BLUEBERRY INDUSTRY COUNCIL" renk={RENK.altin} />
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S17;
