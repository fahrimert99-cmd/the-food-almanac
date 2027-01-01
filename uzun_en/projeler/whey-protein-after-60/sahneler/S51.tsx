// Sahne 51 — adım 3: açığı kapat. Temsili açık çubuğu, yarım ölçek rozeti.
import React from "react";
import { BaslikBlok, Etiket, INTER, Ikon, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const X = 1180, W = 660, Y = 478;

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGap = K(0, "gap"), tDol = K(0, "fills"), tHalf = K(1, "Half"), tMore = K(2, "More");
  const a = eout(ilerle(t, tGap, 0.5)) * sol(t, tHalf - 0.2);
  const dol = eout(ilerle(t, tDol - 0.3, 0.9));
  const yazi: React.CSSProperties = { position: "absolute", fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert };
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1840])}>
        <Etiket t={t} bas={K(1, "oatmeal")} capa={[390, 780]} konum={[190, 640]} metin="OATMEAL" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1180} y={220} boyut={112} />
      <div style={{ opacity: a }}>
        <div style={{ position: "absolute", left: X, top: Y, width: W, height: 90, border: `4px dashed ${RENK.mercan}`,
          borderRadius: 16, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: X, top: Y, width: W * 0.68, height: 90, background: RENK.yesil, borderRadius: 16 }} />
        <div style={{ position: "absolute", left: X + W * 0.68, top: Y, width: W * 0.32 * dol, height: 90, background: RENK.altin,
          borderRadius: 16 }} />
        <div style={{ ...yazi, left: X, top: Y + 106 }}>FROM FOOD</div>
        <div style={{ ...yazi, left: X + W * 0.68, width: W * 0.32, textAlign: "center", top: Y + 106, color: RENK.mercan }}>THE GAP</div>
        <div style={{ ...yazi, left: X, top: Y - 44, fontSize: 22, color: RENK.gri, letterSpacing: 3 }}>ILLUSTRATIVE</div>
      </div>
      <VurguRozet t={t} bas={tHalf} vurgu="½ SCOOP" not="MAY BE ENOUGH" x={1500} y={420} genislik={480} />
      <Not t={t} bas={K(1, "yogurt")} metin="In oatmeal or yogurt" x={1500} y={640} hiza="orta" genislik={500} boyut={36} />
      <Ikon t={t} bas={tMore} ad="carpi" x={1270} y={790} zemin={RENK.mercan} />
      <Not t={t} bas={tMore + 0.1} metin="MORE ≠ BETTER" x={1345} y={765} boyut={46} agirlik={800} />
    </>
  );
};

export default S51;
