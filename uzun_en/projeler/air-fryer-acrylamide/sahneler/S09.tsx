// Sahne 9 — uzun süre + kuru ısı, akrilamid sorusuna bağlanır.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSure = K(0, "longer time"), tIsi = K(0, "dry heat"), tSoru = K(1, "acrylamide"), tBasit = K(1, "not as simple"), tYag = K(1, "oil question");
  const pI = eout(ilerle(t, tIsi, 0.6)) * (1 - ilerle(t, tSoru - 0.3, 0.4));
  const Hapcik: React.FC<{ bas: number; ust: string; alt: string; x: number; renk: string }> = ({ bas, ust, alt, x, renk }) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 222, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, width: 300, textAlign: "center",
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 22, padding: "10px 0 12px", fontFamily: "Inter, sans-serif", color: RENK.lacivert }}>
        <div style={{ fontWeight: 800, fontSize: 24, letterSpacing: 2 }}>{ust}</div>
        <div style={{ fontWeight: 800, fontSize: 30, color: renk }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        {/* paneldeki ve kadrandaki sahte yazılar örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="543,204 735,155 794,207 612,260" fill="#2b2a28" />
          <ellipse cx={510} cy={142} rx={72} ry={17} transform="rotate(-10 510 142)" fill="#a9a7a0" />
          <ellipse cx={557} cy={256} rx={24} ry={11} fill="#aaa79e" />
          <ellipse cx={1447} cy={701} rx={24} ry={15} fill="#e9e6da" />
          {/* kuru sıcak hava çizgileri */}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${640 + i * 130} ${590 - ((t * 30 + i * 17) % 40)} q -28 -34 0 -68 t 0 -68`} fill="none" stroke={RENK.mercan}
              strokeWidth={8} strokeLinecap="round" opacity={pI * 0.8} />
          ))}
        </svg>
        <Etiket t={t} bas={tSure} bitis={tSoru - 0.2} capa={[1370, 690]} konum={[1420, 290]} metin="LONGER TIME" renk={RENK.altin} />
        <Etiket t={t} bas={tIsi} bitis={tSoru - 0.2} capa={[880, 470]} konum={[1090, 210]} metin="DRY HEAT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={tSoru} metin="ACRYLAMIDE?" x={1340} y={140} boyut={112} renk={RENK.lacivert} hiza="orta" />
      <Hapcik bas={tBasit} ust="ACRYLAMIDE" alt="NOT AS SIMPLE" x={1180} renk={RENK.mercan} />
      <Hapcik bas={tYag} ust="OIL QUESTION" alt="SIMPLER" x={1500} renk={RENK.yesil} />
    </>
  );
};

export default S09;
