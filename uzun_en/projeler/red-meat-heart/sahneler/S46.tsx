// Sahne 46 — protein kaynakları ve güne yayma: üç tabak = üç öğün.
import React from "react";
import { Baslik, Kamera, RENK, SP, INTER, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const KAYNAK = [["Fish", "FISH"], ["poultry", "POULTRY"], ["eggs", "EGGS"], ["yogurt", "YOGURT"], ["cottage cheese", "COTTAGE CHEESE"], ["tofu", "TOFU"], ["beans", "BEANS"]];
const OGUN = [["breakfast", "BREAKFAST", 360], ["lunch", "LUNCH", 960], ["dinner", "DINNER", 1560]] as const;

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [50, 30, 1820])} />
      <div style={{ position: "absolute", left: 40, right: 40, top: 105, display: "flex", justifyContent: "center", gap: 14 }}>
        {KAYNAK.map(([ifade, ad]) => {
          const [sc, al] = pop(t, K(0, ifade), 0.45);
          return (
            <div key={ad} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, fontSize: 30,
              color: RENK.murekkep, background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, borderRadius: 999, padding: "10px 22px",
              boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{ad}</div>
          );
        })}
      </div>
      {OGUN.map(([ifade, ad, x]) => (
        <Baslik key={ad} t={t} bas={K(1, ifade)} metin={ad} x={x} y={880} boyut={66} hiza="orta" renk={RENK.lacivert} />
      ))}
      <Baslik t={t} bas={K(1, "daily total")} metin="SPREAD IT ACROSS THE DAY" x={960} y={208} boyut={46} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S46;
