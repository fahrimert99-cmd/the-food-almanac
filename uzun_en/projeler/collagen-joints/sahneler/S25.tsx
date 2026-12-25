// Sahne 25 — katılımcıların profili: yaş ve kadın oranı; 75 yaşında bir erkeğe uymayabilir.
import React from "react";
import { BaslikBlok, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSonuc = K(1, "So the results");
  const tErkek = K(1, "75 year old man");
  const aK = eout(ilerle(t, tSonuc, 0.5));
  return (
    <>
      {/* alt kenardaki imza benzeri iz pencere dışında */}
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [80, 10, 1760], [140, 30, 1660])} />
      <VurguRozet t={t} bas={K(0, "early fifties")} bitis={tSonuc - 0.2} vurgu="EARLY 50s" not="average age" x={520} y={40} boyut={84} genislik={430} />
      <VurguRozet t={t} bas={K(0, "90 percent")} bitis={tSonuc - 0.2} vurgu="90%+" not="of those analyzed were women" x={1320} y={40}
        boyut={84} genislik={470} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 480, top: 40, width: 960, height: 130 + 70 * eout(ilerle(t, tErkek - 0.2, 0.4)) + 50 * eout(ilerle(t, K(1, "many people watching") - 0.2, 0.4)), opacity: aK * sol(t, 1e9), borderRadius: 30,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, boxShadow: "0 12px 30px rgba(48,40,34,0.2)",
        fontFamily: INTER, transform: `translateY(${(1 - aK) * -16}px)` }} />
      <BaslikBlok t={t} bas={K(1, "may not describe")} satirlar={["MAY NOT DESCRIBE"]} x={960} y={105} boyut={74} hiza="orta" />
      <BaslikBlok t={t} bas={tErkek} satirlar={["A 75-YEAR-OLD MAN"]} x={960} y={185} boyut={74} hiza="orta" renkler={[RENK.mercan]} />
      <Not t={t} bas={K(1, "many people watching")} metin="or many people watching" x={960} y={232} hiza="orta" genislik={600} boyut={32} />
    </>
  );
};

export default S25;
