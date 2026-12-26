// Sahne 26 — İspanya çalışması: 715 yaşlı hipertansiyon hastası, 3+ fincan.
import React from "react";
import { Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "aged 63"), metin: "AGED 63+", y: 440 },
    { bas: K(0, "wearing monitors"), metin: "FULL-DAY MONITORING", y: 520 },
  ];
  return (
    <>
      {/* dar pencere: görselin kâğıt kenarları dışarıda */}
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [100, 45, 1720], [150, 75, 1620])}>
        <Etiket t={t} bas={K(1, "three or more cups")} capa={[955, 715]} konum={[960, 545]} metin="3+ CUPS" renk={RENK.mercan} boyut={34} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "715")} vurgu="715" not="ADULTS WITH HYPERTENSION" x={300} y={150} genislik={440} />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: 300, top: h.y, transform: `translate(-50%,0) scale(${sc})`,
            opacity: al * sol(t, s.cumleler[1].bas) }}>
            <Hap metin={h.metin} renk={RENK.altin} boyut={26} />
          </div>
        );
      })}
      <VurguRozet t={t} bas={K(1, "more likely")} vurgu="MORE LIKELY" not="POORLY CONTROLLED PRESSURE" x={1610} y={150}
        renk={RENK.mercan} genislik={500} boyut={76} />
      <VurguRozet t={t} bas={K(1, "drinking none")} vurgu="VS. NONE" x={1610} y={320} renk={RENK.yesil} genislik={300} boyut={56} />
    </>
  );
};

export default S26;
