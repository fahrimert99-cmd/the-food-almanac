// Sahne 7 — lignanlar: bağırsak bakterileri dönüştürür; en zengin besin kaynağı.
import React from "react";
import { Baslik, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tInst = s.cumleler[1].bas;
  const adimlar = [
    { bas: K(0, "plant compounds"), metin: "PLANT COMPOUNDS", renk: RENK.yesil },
    { bas: K(0, "gut bacteria"), metin: "GUT BACTERIA", renk: RENK.altin },
    { bas: K(0, "absorb") - 0.3, metin: "BODY CAN ABSORB", renk: RENK.koyuYesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 10, 1820])}>
        <Etiket t={t} bas={K(1, "flaxseed")} capa={[830, 640]} konum={[280, 560]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={0.05} bitis={tInst - 0.2} metin="LIGNANS" x={1480} y={160} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      {adimlar.map((a, i) => {
        const [sc, al] = pop(t, a.bas, 0.5);
        return (
          <div key={a.metin} style={{ position: "absolute", left: 1480, top: 255 + i * 112, transform: "translateX(-50%)",
            opacity: al * sol(t, tInst - 0.2), display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ transform: `scale(${sc})`, background: RENK.kagitAcik, border: `3px solid ${a.renk}`, borderRadius: 999,
              padding: "12px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep,
              whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{a.metin}</div>
            {i < 2 && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.altin, lineHeight: "44px" }}>↓</div>}
          </div>
        );
      })}
      <BaslikBlok t={t} bas={K(1, "richest")} satirlar={["THE RICHEST", "FOOD SOURCE"]} x={1480} y={260} boyut={96} hiza="orta" />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={tInst} y={34} />
    </>
  );
};

export default S07;
