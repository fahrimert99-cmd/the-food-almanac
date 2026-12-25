// Sahne 17 — yaşlı İspanyollar: en çok vs en az yoğurt (–40%).
import React from "react";
import { BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "ate the most"), metin: "MOST YOGURT", renk: RENK.yesil },
    { bas: K(0, "the least"), metin: "LEAST", renk: RENK.gri },
  ];
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "yogurt")} capa={[455, 560]} konum={[430, 270]} metin="YOGURT" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={0.25} satirlar={s.meta.baslik!.satirlar} x={1575} y={190} boyut={108} hiza="orta" />
      <div style={{ position: "absolute", left: 1575, top: 420, transform: "translateX(-50%)" }}>
        {(() => { const [sc, al] = pop(t, K(0, "four years"), 0.5);
          return <div style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin="ABOUT 4 YEARS" renk={RENK.altin} boyut={30} /></div>; })()}
      </div>
      <VurguRozet t={t} bas={K(0, "40 percent")} vurgu={s.meta.baslik!.vurgu!} not="lower risk" x={1575} y={520} genislik={420} boyut={128} />
      <div style={{ position: "absolute", left: 1575, top: 790, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        {haplar.map((h, i) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <React.Fragment key={h.metin}>
              {i > 0 && <span style={{ opacity: al, fontFamily: "Inter", fontWeight: 800, fontSize: 22, color: RENK.lacivert }}>VS</span>}
              <div style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={h.metin} renk={h.renk} boyut={28} /></div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export default S17;
