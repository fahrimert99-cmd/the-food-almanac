// Sahne 12 — 2012 çalışması: 28 gönüllü, nar suyu ve benzer kalorili plasebo.
import React from "react";
import { Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sw, aw] = pop(t, K(0, "four weeks"), 0.5);
  const [sa, aa] = pop(t, K(0, "another time"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "two cups")} capa={[660, 520]} konum={[280, 560]} metin="ABOUT 2 CUPS A DAY" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(0, "placebo")} capa={[1270, 520]} konum={[1640, 520]} metin="PLACEBO DRINK" renk={RENK.lacivert} boyut={32} />
        <Etiket t={t} bas={K(0, "similar calories")} capa={[1270, 700]} konum={[1640, 670]} metin="SIMILAR CALORIES" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "28")} vurgu="28" not="overweight volunteers" x={280} y={180} genislik={400} boyut={130} />
      <div style={{ position: "absolute", left: 280, top: 700, transform: `translate(-50%,-50%) scale(${sw})`, opacity: aw }}>
        <Hap metin="FOR 4 WEEKS" renk={RENK.mercan} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1640, top: 370, transform: `translate(-50%,-50%) scale(${sa})`, opacity: aa }}>
        <Hap metin="AT ANOTHER TIME" renk={RENK.lacivert} boyut={28} />
      </div>
    </>
  );
};

export default S12;
