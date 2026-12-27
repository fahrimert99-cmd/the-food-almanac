// Sahne 23 — neden? Tükürük enzimi nişastayı parçalar; asidin onu yavaşlattığı düşünülüyor.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAcid = K(2, "acid"), tYavas = K(2, "slows"), tSugar = K(2, "breaks into sugar");
  const adimlar = [
    { bas: K(1, "Starch"), ust: "STARCH", alt: "digestion" },
    { bas: K(1, "mouth"), ust: "IN THE MOUTH", alt: "enzyme in saliva" },
    { bas: tSugar, ust: "SUGAR", alt: "released more slowly" },
  ];
  const aY = eout(ilerle(t, tYavas, 0.5));
  const aR = eout(ilerle(t, K(2, "researchers"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1760])}>
        <Etiket t={t} bas={K(1, "Starch")} capa={[430, 500]} konum={[270, 260]} metin="STARCH" renk={RENK.altin} />
        <Etiket t={t} bas={tAcid} capa={[900, 640]} konum={[990, 900]} metin="ACID" renk={RENK.mercan} />
      </Kamera>
      <Ikon t={t} bas={0.05} ad="soru" x={1500} y={240} boyut={150} zemin={RENK.altin} bitis={K(1, "Starch") + 0.2} />
      <BaslikBlok t={t} bas={tAcid} satirlar={s.meta.baslik!.satirlar} x={1500} y={170} boyut={100} hiza="orta" />
      {adimlar.map((o, i) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        const yavas = i === 1 ? aY : 0;
        return (
          <React.Fragment key={o.ust}>
            {i > 0 && <div style={{ position: "absolute", left: 1500, top: 395 + (i - 1) * 180 + 126, transform: "translateX(-50%) rotate(90deg)",
              opacity: al, fontFamily: INTER, fontWeight: 800, fontSize: 46, color: RENK.altin }}>→</div>}
            <div style={{ position: "absolute", left: 1500, top: 395 + i * 180, width: 480, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
              background: RENK.kagitAcik, border: `4px solid ${yavas > 0.5 ? RENK.mercan : RENK.lacivert}`, borderRadius: 24, textAlign: "center",
              padding: "16px 0", fontFamily: INTER, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
              <div style={{ fontWeight: 800, fontSize: 36, letterSpacing: 2 }}>{o.ust}</div>
              <div style={{ fontWeight: 500, fontSize: 26 }}>{o.alt}</div>
            </div>
          </React.Fragment>
        );
      })}
      <Ikon t={t} bas={tYavas} ad="saat" x={1780} y={640} boyut={90} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 1500, top: 890, transform: "translateX(-50%)", opacity: aR, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: RENK.gri }}>THE RESEARCHERS’ EXPLANATION</div>
      {/* yavaş salınan parçacıklar */}
      <Parcaciklar t={t} bas={tSugar} kaynak={[780, 430]} hedef={[1240, 810]} adet={18} aralik={0.16} omur={2.4} kavis={-60} tohum="s23" hedefYayilma={70} />
    </>
  );
};

export default S23;
