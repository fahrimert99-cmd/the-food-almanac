// Sahne 42 — sıvı kısıtlaması: karpuz da günlük sıvı toplamına sayılabilir.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(1, "heart"), metin: "HEART REASONS", x: 1200 },
    { bas: K(1, "kidney"), metin: "KIDNEY REASONS", x: 1560 },
  ];
  const tSay = K(1, "count it");
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(1, "mostly water")} capa={[700, 240]} konum={[965, 175]} metin="MOSTLY WATER" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "fluid")} metin="FLUID LIMITS" x={1380} y={300} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(1, "told to restrict")} metin="Told to restrict fluids?" x={1380} y={385} boyut={40} hiza="orta" />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 500, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
            <Hap metin={h.metin} renk={RENK.altin} boyut={26} />
          </div>
        );
      })}
      <Baslik t={t} bas={tSay} metin={s.meta.baslik?.satirlar[0] ?? ""} x={1380} y={670} boyut={108} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tSay + 0.2} metin={s.meta.baslik?.satirlar[1] ?? ""} x={1380} y={785} boyut={108} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "daily total")} metin="toward your daily total" x={1380} y={855} boyut={34} hiza="orta" />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S42;
