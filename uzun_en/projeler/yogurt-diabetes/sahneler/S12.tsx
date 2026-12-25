// Sahne 12 — sonuç: toplam süt ürünü az fark etti, yoğurt öne çıktı.
import React from "react";
import { ANTON, Etiket, IkonYol, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSayi = K(0, "15,000"), tSut = K(1, "total dairy"), tFark = K(1, "little difference");
  const tYogurt = K(2, "yogurt"), tSik = K(2, "more often"), tDusuk = K(2, "lower their risk");
  const aHalka = eout(ilerle(t, tYogurt, 0.8));
  const bitisSut = tYogurt - 0.2;
  const [sF, aF] = pop(t, tFark, 0.5);
  const kutu = (bas: number, ust: string, alt: string, yukari: boolean, x: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 270, width: 270, transform: `translate(-50%,0) scale(${sc})`, opacity: al, textAlign: "center",
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "18px 0 14px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ display: "flex", justifyContent: "center", transform: `rotate(${yukari ? -90 : 90}deg)` }}><IkonYol ad="ok" boyut={96} renk={renk} /></div>
        <div style={{ fontFamily: ANTON, fontSize: 46, color: renk, lineHeight: 1.2 }}>{ust}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1780])}>
        {aHalka > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <ellipse cx={1185} cy={785} rx={305} ry={195} fill="none" stroke={RENK.altin} strokeWidth={7} strokeDasharray="18 12" opacity={aHalka} />
          </svg>
        )}
        <Etiket t={t} bas={tSut - 0.05} bitis={bitisSut} capa={[730, 420]} konum={[1090, 400]} metin="TOTAL DAIRY" renk={RENK.lacivert} boyut={30} />
        <Etiket t={t} bas={tYogurt - 0.05} capa={[1330, 700]} konum={[1550, 570]} metin="YOGURT" renk={RENK.altin} boyut={32} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={tSayi - 0.1} bitis={tSut - 0.2} vurgu="≈15,000" not="developed type 2 diabetes" x={1470} y={220} genislik={520} boyut={120} />
      <div style={{ position: "absolute", left: 1470, top: 210, transform: `translate(-50%,0) scale(${sF})`, opacity: aF * sol(t, bitisSut),
        whiteSpace: "nowrap", fontFamily: ANTON, fontSize: 70, color: RENK.lacivert }}>LITTLE DIFFERENCE</div>
      {kutu(tSik, "MORE", "often eaten", true, 1300, RENK.koyuYesil)}
      {kutu(tDusuk, "LOWER", "risk tended to be", false, 1650, RENK.altin)}
    </>
  );
};

export default S12;
