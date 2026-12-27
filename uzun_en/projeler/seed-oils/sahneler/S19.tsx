// Sahne 19 — 54 beslenme denemesi: iki kâse arasında kalori kalori yer değiştirme.
import React from "react";
import { Baslik, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(1, "one fat"), x: 390, y: 820, metin: "ONE FAT", renk: RENK.altin },
    { bas: K(1, "another"), x: 790, y: 820, metin: "ANOTHER", renk: RENK.yesil },
    { bas: K(1, "calorie for calorie"), x: 590, y: 908, metin: "CALORIE FOR CALORIE", renk: RENK.lacivert },
  ];
  const [so, ao] = pop(t, K(1, "takes the place"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [24, 16, 1830])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2018")} />}
      <Baslik t={t} bas={K(0, "54")} metin={s.meta.baslik?.satirlar[0] ?? "54 TRIALS"} x={1420} y={390} boyut={170} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "controlled")} metin="controlled feeding trials" x={1420} y={500} boyut={40} hiza="orta" genislik={700} />
      <Baslik t={t} bas={K(1, "LDL")} metin="WHAT HAPPENS TO LDL?" x={1420} y={680} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 590, top: 820, transform: `translate(-50%, -50%) scale(${so})`, opacity: ao,
        fontSize: 72, fontWeight: 800, color: RENK.altin }}>⇄</div>
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: h.y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
            <Hap metin={h.metin} renk={h.renk} />
          </div>
        );
      })}
    </>
  );
};

export default S19;
