// Sahne 33: tuzluk değişimi sodyumun küçük bir dilimi; ev yemeğinde fayda daha büyük.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.2;
  const tD = K(0, "swapping");
  const aD = eout(ilerle(t, tD, 0.6)) * sol(t, cikis);
  const pD = eout(ilerle(t, K(0, "small slice"), 0.8));
  const [sc, al] = pop(t, K(0, "sodium") - 0.1, 0.5);
  const R = 120, C = 2 * Math.PI * R;
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [90, 45, 1750])}>
        <Etiket t={t} bas={K(0, "prepared food")} bitis={cikis} capa={[640, 560]} konum={[330, 330]} metin="PREPARED FOOD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "shaker")} bitis={cikis} capa={[1185, 520]} konum={[900, 160]} metin="YOUR SHAKER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "home cooking")} capa={[640, 560]} konum={[330, 330]} metin="HOME COOKING" renk={RENK.yesil} />
      </Kamera>
      {/* temsili halka: sayı yok */}
      {aD > 0 && (
        <div style={{ position: "absolute", left: 0, top: 0, opacity: aD }}>
          <svg width={1920} height={1080} style={{ position: "absolute" }}>
            <g transform="translate(1530 300) rotate(-90)">
              <circle r={R} fill="none" stroke="#DCD3C0" strokeWidth={56} />
              <circle r={R} fill="none" stroke={RENK.altin} strokeWidth={66} strokeDasharray={`${C * 0.11 * pD} ${C}`} />
            </g>
          </svg>
          <div style={{ position: "absolute", left: 1530, top: 300, transform: "translate(-50%,-50%)", fontFamily: ANTON, fontSize: 36,
            textAlign: "center", lineHeight: 1.15, color: RENK.lacivert, whiteSpace: "nowrap" }}>YOUR<br />SODIUM</div>
          <div style={{ position: "absolute", left: 1530, top: 500, transform: `translate(-50%,0) scale(${sc})`, opacity: al, fontFamily: INTER,
            fontWeight: 800, fontSize: 30, color: RENK.altin, whiteSpace: "nowrap" }}>SHAKER: SMALL SLICE</div>
          <div style={{ position: "absolute", left: 1530, top: 548, transform: "translateX(-50%)", fontFamily: INTER, fontWeight: 700,
            fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
        </div>
      )}
      <KaynakEtiketi t={t} bas={K(1, "American Heart")} metin="American Heart Association" />
      <Baslik t={t} bas={K(1, "help")} metin="HELPS MOST" x={1860} y={200} boyut={104} renk={RENK.koyuYesil} hiza="sag" />
      <Baslik t={t} bas={K(1, "most salt")} metin="WHEN SALT COMES FROM HOME COOKING" x={1860} y={310} boyut={48} renk={RENK.lacivert} hiza="sag" />
    </>
  );
};

export default S;
