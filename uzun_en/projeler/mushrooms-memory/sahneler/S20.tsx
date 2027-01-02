import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani,
  pop, sayac } from "../kutuphane";

// Ohsaki çalışması: büyük sayaç + yaklaşık altı yıllık takip çizgisi
const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tN = K(0, "13,230"), t65 = K(0, "65"), tIz = K(0, "then tracked"), tYil = K(0, "nearly six");
  const [sc, al] = pop(t, t65, 0.5);
  const pCiz = eout(ilerle(t, tIz, tYil - tIz + 0.6));
  const aC = eout(ilerle(t, tIz, 0.4));
  const x0 = 1100, x1 = 1760, y = 760;
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 35, 1790])}>
        <Etiket t={t} bas={K(0, "mushroom habits")} metin="MUSHROOM HABITS" capa={[450, 590]} konum={[470, 250]} renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Ohsaki")} metin="THE OHSAKI STUDY" x={1430} y={215} boyut={62} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1080, width: 700, top: 270, textAlign: "center", fontFamily: ANTON, fontSize: 176,
        color: RENK.lacivert, opacity: eout(ilerle(t, tN, 0.3)) }}>{Number(sayac(t, tN, 13230, 0.9)).toLocaleString("en-US")}</div>
      <Baslik t={t} bas={K(0, "adults")} metin="ADULTS" x={1430} y={540} boyut={76} hiza="orta" renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 1430, top: 600, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.altin, color: "#fff", borderRadius: 999, padding: "10px 30px", fontFamily: INTER,
        fontWeight: 800, fontSize: 34 }}>AGED 65+</div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aC }}>
        <line x1={x0} x2={x0 + (x1 - x0) * pCiz} y1={y} y2={y} stroke={RENK.koyuYesil} strokeWidth={10} strokeLinecap="round" />
        <circle cx={x0} cy={y} r={15} fill={RENK.koyuYesil} />
        <circle cx={x0 + (x1 - x0) * pCiz} cy={y} r={15} fill={RENK.altin} />
      </svg>
      <Not t={t} bas={tIz} metin="new dementia cases tracked" x={1430} y={700} hiza="orta" genislik={700} boyut={32} />
      <Baslik t={t} bas={tYil} metin="NEARLY 6 YEARS" x={1430} y={845} boyut={68} hiza="orta" renk={RENK.mercan} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};
export default S20;
