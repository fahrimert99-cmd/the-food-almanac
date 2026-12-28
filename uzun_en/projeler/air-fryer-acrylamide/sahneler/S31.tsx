// Sahne 31 — açık kalan uçlar: sigara içenlerde akciğer; böbrek, rahim, yumurtalık.
import React from "react";
import { INTER, BaslikBlok, KaynakEtiketi, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; ust: string; alt: string; y: number; renk?: string }> = ({ t, bas, ust, alt, y, renk = RENK.altin }) => {
  const a = eout(ilerle(t, bas, 0.5));
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", right: 56, top: y, width: 600, boxSizing: "border-box", opacity: a, transform: `translateX(${(1 - a) * 30}px)`,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "12px 24px", textAlign: "center",
      fontFamily: INTER, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ fontWeight: 800, fontSize: 34, lineHeight: 1.3 }}>{ust}</div>
      <div style={{ fontWeight: 600, fontSize: 26, lineHeight: 1.3 }}>{alt}</div>
    </div>
  );
};

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 34, 1840])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(2, "earlier review")} />}
      <BaslikBlok t={t} bas={K(0, "loose")} satirlar={["LOOSE", "ENDS"]} x={70} y={230} boyut={104} />
      {t < gec + 0.6 && (
        <div style={{ opacity: 1 - ilerle(t, gec, 0.4) }}>
          <Kart t={t} bas={K(1, "smokers")} ust="IN SMOKERS" alt="2022 analysis" y={140} />
          <Kart t={t} bas={K(1, "higher risk")} ust="HIGHER RISK" alt="of lung cancer" y={280} renk={RENK.mercan} />
        </div>
      )}
      <Not t={t} bas={K(2, "could not rule out")} metin="could not rule out a small link:" x={1564} y={130} hiza="orta" genislik={620} boyut={32} />
      <Kart t={t} bas={K(2, "kidney")} ust="KIDNEY CANCER" alt="small link possible" y={195} />
      <Kart t={t} bas={K(2, "womb")} ust="WOMB & OVARIAN" alt="in people who never smoked" y={325} />
    </>
  );
};

export default S31;
