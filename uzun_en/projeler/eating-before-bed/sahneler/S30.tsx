// Sahne 30 — karşılıklı sandalyeler: Japon çalışmasında 147 reflü hastası, 294 belirtisiz kişi.
import React from "react";
import { Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { metin: "JAPANESE STUDY", bas: K(0, "Japanese"), x: 960, y: 150, renk: RENK.lacivert },
    { metin: "SAME AGE AND SEX", bas: K(0, "same age"), x: 960, y: 900, renk: RENK.altin },
  ];
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 34, 1820])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "147")} vurgu="147" not="with reflux disease" x={340} y={108} renk={RENK.mercan} genislik={380} boyut={80} />
      <VurguRozet t={t} bas={K(0, "294")} vurgu="294" not="without symptoms" x={1580} y={108} renk={RENK.yesil} genislik={380} boyut={80} />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: h.y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
            <Hap metin={h.metin} renk={h.renk} boyut={32} />
          </div>
        );
      })}
    </>
  );
};

export default S30;
