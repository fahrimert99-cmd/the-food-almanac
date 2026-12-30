// Sahne 17 — bütün somunlarda ekilmemiş küf lekeleri, olası kaynaklar, yazarların sonucu.
import React from "react";
import { Etiket, Hap, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const KAYNAKLAR = [
  { ifade: "bakery", metin: "BAKERY?" },
  { ifade: "packaging", metin: "PACKAGING?" },
  { ifade: "air", metin: "AIR?" },
];

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSonuc = K(2, "authors concluded");
  const [sv, av] = pop(t, K(2, "not advisable"), 0.55);
  const [sa, aa] = pop(t, tSonuc, 0.5);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 44, 1780])}>
        <Etiket t={t} bas={K(0, "extra mold spots")} bitis={tSonuc} capa={[580, 505]} konum={[270, 330]} metin="EXTRA SPOTS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "planted")} bitis={tSonuc} capa={[1158, 476]} konum={[1610, 340]} metin="NOT PLANTED" renk={RENK.altin} />
      </Kamera>
      {KAYNAKLAR.map((k, i) => {
        const bas = K(1, k.ifade);
        const [sc, al] = pop(t, bas, 0.5);
        return (
          <div key={k.metin} style={{ position: "absolute", left: 560 + i * 400, top: 150, transform: `translate(-50%, 0) scale(${sc})`,
            opacity: al * sol(t, tSonuc) }}>
            <Hap metin={k.metin} renk={RENK.lacivert} boyut={32} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 960, top: 120, transform: `translate(-50%, 0) scale(${sv})`, opacity: av, whiteSpace: "nowrap",
        background: RENK.mercan, color: "#fff", borderRadius: 22, padding: "10px 40px", fontFamily: INTER, fontWeight: 800, fontSize: 46 }}>
        NOT ADVISABLE
      </div>
      <div style={{ position: "absolute", left: 960, top: 66, transform: `translate(-50%, 0) scale(${sa})`, opacity: aa, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert }}>
        EATING PARTLY MOLDY BREAD
      </div>
      <KaynakEtiketi t={t} metin="Ollinger et al. · Food Chem X · 2024" bas={tSonuc} />
    </>
  );
};

export default S17;
