// Sahne 28 — NTP sınıflaması hayvan kanıtına dayanır; günlük diyetteki miktarlar için bilgi vermez.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const c2 = c[2].bas - 0.2;
  const [sk, ak] = pop(t, K(0, "National"), 0.55);
  const aR = eout(ilerle(t, K(0, "reasonably"), 0.5));
  const [sa, aa] = pop(t, K(1, "animal evidence"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [40, 40, 1840], [120, 80, 1700])}>
        {/* şişe üstündeki sahte yazı örtülür */}
        <div style={{ position: "absolute", left: 508, top: 648, width: 66, height: 76,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #e6dccb 0%, #e6dccb 62%, rgba(230,220,203,0) 100%)" }} />
        <Etiket t={t} bas={K(2, "ordinary diet")} capa={[1500, 875]} konum={[1520, 640]} metin="ORDINARY DIET?" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <div style={{ position: "absolute", left: 1530, top: 150, width: 660, transform: `translate(-50%,0) scale(${sk})`, opacity: ak * sol(t, c2),
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "18px 24px", textAlign: "center",
        fontFamily: INTER, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontWeight: 800, fontSize: 26, color: RENK.altin, letterSpacing: 2 }}>NATIONAL TOXICOLOGY PROGRAM</div>
        <div style={{ opacity: aR, fontWeight: 800, fontSize: 34, lineHeight: 1.3, color: RENK.lacivert, marginTop: 8 }}>
          “Reasonably anticipated to be a human carcinogen”</div>
      </div>
      <div style={{ position: "absolute", left: 1530, top: 390, transform: `translate(-50%,0) scale(${sa})`, opacity: aa * sol(t, c2),
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 32px", fontFamily: INTER, fontWeight: 800, fontSize: 28,
        whiteSpace: "nowrap" }}>BASED ON ANIMAL EVIDENCE</div>
      <Baslik t={t} bas={K(2, "seriously")} metin="TAKE IT SERIOUSLY" x={1530} y={220} boyut={70} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "does not tell")} metin="BUT AT DIETARY" x={1530} y={340} boyut={62} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "amounts")} metin="AMOUNTS: UNKNOWN" x={1530} y={420} boyut={62} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S28;
