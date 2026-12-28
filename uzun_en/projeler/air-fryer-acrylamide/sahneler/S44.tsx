// Sahne 44 — sardalya çalışması: oksitlenmiş kolesterol arttı, bazı çoklu doymamış yağlar azaldı.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCare = K(0, "some care"), tSar = K(1, "sardines"), tChol = K(1, "oxidized"), tFat = K(1, "some healthy");
  const tPar = K(2, "parsley"), tChv = K(2, "chives"), tHelp = K(2, "helped");
  const kart = (bas: number, ok: string, ust: string, alt: string, renk: string, y: number) => {
    const [sc, al] = pop(t, bas, 0.6);
    return (
      <div style={{ position: "absolute", left: 1720, top: y, width: 320, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, textAlign: "center", padding: "10px 0 18px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 96, lineHeight: 1.1, color: renk }}>{ok}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, lineHeight: 1.25, color: RENK.lacivert }}>{ust}<br />{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 25, 1840])}>
        <Etiket t={t} bas={tSar} capa={[590, 520]} konum={[210, 440]} metin="SARDINES" renk={RENK.lacivert} />
        <Etiket t={t} bas={tPar} capa={[790, 535]} konum={[210, 620]} metin="PARSLEY" renk={RENK.yesil} />
        <Etiket t={t} bas={tChv} capa={[1035, 660]} konum={[210, 800]} metin="CHIVES" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={s.cumleler[1].bas} />}
      <Baslik t={t} bas={tCare} metin="SOME CARE" x={60} y={230} boyut={76} renk={RENK.mercan} />
      {kart(tChol, "↑", "OXIDIZED", "CHOLESTEROL", RENK.mercan, 170)}
      {kart(tFat, "↓", "SOME HEALTHY", "FATS", RENK.altin, 450)}
      {kart(tHelp, "✓", "HERBS HELPED", "IN MOST SAMPLES", RENK.yesil, 730)}
    </>
  );
};

export default S44;
