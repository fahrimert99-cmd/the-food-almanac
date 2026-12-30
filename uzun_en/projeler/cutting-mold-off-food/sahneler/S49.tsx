// Sahne 49 — 65 yaş üstü: solda çift, sağda başlık ve CDC notu.
import React from "react";
import { Baslik, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(2, "feel well"), metin: "EVEN IF YOU FEEL WELL", y: 700 },
    { bas: K(2, "trimmed bread"), metin: "EVEN AFTER DECADES OF TRIMMING", y: 790 },
  ];
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])} />
      <Baslik t={t} bas={K(0, "careful")} bitis={K(1, "adults") - 0.3} metin="BE CAREFUL LATER IN LIFE" x={1500} y={500} boyut={58}
        renk={RENK.lacivert} hiza="orta" />
      {/* bölüm rozeti sol üstte olduğundan kaynak hapı biraz sonra gelir */}
      <KaynakEtiketi t={t} bas={Math.max(3.5, K(1, "CDC"))} metin="CDC" />
      <Baslik t={t} bas={K(1, "adults")} metin="AFTER 65" x={1500} y={260} boyut={160} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "higher risk")} vurgu="HIGHER RISK" not="from food poisoning" x={1500} y={390} genislik={560} boyut={88} renk={RENK.mercan} />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: 1500, top: h.y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
            <Hap metin={h.metin} renk={RENK.altin} boyut={28} />
          </div>
        );
      })}
      <Not t={t} bas={K(2, "That matters")} metin="That matters" x={1500} y={636} boyut={32} hiza="orta" genislik={500} />
    </>
  );
};

export default S49;
