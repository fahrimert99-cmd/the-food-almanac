// Sahne 10 — lif safra asitlerini bağlar; karaciğer kandan LDL çeker.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "The liver");
  const kutular = [
    { bas: K(1, "The liver"), ad: "LIVER", alt: "needs new bile acids", renk: RENK.koyuYesil },
    { bas: K(1, "LDL"), ad: "PULLS IN LDL", alt: "often called “bad” cholesterol", renk: RENK.mercan },
    { bas: K(1, "bloodstream"), ad: "FROM THE BLOOD", alt: "out of the bloodstream", renk: RENK.altin },
    { bas: K(1, "new ones"), ad: "NEW BILE ACIDS", alt: "made from that cholesterol", renk: RENK.yesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "soluble fiber")} bitis={t2 - 0.2} capa={[470, 620]} konum={[1080, 690]} metin="SOLUBLE FIBER" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "bile acids")} bitis={t2 - 0.2} capa={[615, 420]} konum={[1080, 560]} metin="BILE ACIDS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "carry")} bitis={t2 - 0.2} capa={[560, 915]} konum={[1080, 850]} metin="CARRIED OUT" renk={RENK.koyuYesil} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "Harvard")} metin="Harvard Health" />
      <BaslikBlok t={t} bas={K(0, "bind")} bitis={t2 - 0.2} satirlar={s.meta.baslik!.satirlar} x={1420} y={220} boyut={110} hiza="orta" />
      {kutular.map((k, i) => {
        const [sc, al] = pop(t, k.bas, 0.55);
        const y = 140 + i * 200;
        return (
          <React.Fragment key={k.ad}>
            {i > 0 && (
              <div style={{ position: "absolute", left: 1400, top: y - 58, width: 60, textAlign: "center", opacity: al,
                fontFamily: INTER, fontWeight: 800, fontSize: 40, color: RENK.altin }}>↓</div>
            )}
            <div style={{ position: "absolute", left: 1140, top: y, width: 580, height: 132, boxSizing: "border-box", opacity: al,
              transform: `scale(${sc})`, background: "#FCF8EC", border: `4px solid ${k.renk}`, borderRadius: 24, textAlign: "center",
              paddingTop: 20, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 40, letterSpacing: 2, color: k.renk }}>{k.ad}</div>
              <div style={{ fontFamily: INTER, fontWeight: 500, fontSize: 26, color: RENK.lacivert }}>{k.alt}</div>
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

export default S10;
