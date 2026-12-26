// Sahne 21 — alışkanlık etkiyi azaltabilir ya da azaltmayabilir; hangi gruptasın?
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ortalanmış, yaylanarak gelen hap.
const P: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.altin, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tBlunt = K(0, "may blunt"), tNot = K(0, "or it may not"), tPrac = K(1, "practical part"), tGroup = K(1, "which group");
  const b1 = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [80, 50, 1760], [0, 0, 1920])}>
        {/* göstergedeki bozuk rakamlar temiz kadranla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={1630} cy={708} rx={82} ry={52} fill="#F3F1E9" stroke="#55564f" strokeWidth={2} />
          {Array.from({ length: 13 }, (_, i) => {
            const a = Math.PI * (0.75 + i * 0.125);
            return <line key={i} x1={1630 + 66 * Math.cos(a)} y1={708 + 40 * Math.sin(a)} x2={1630 + 77 * Math.cos(a)}
              y2={708 + 48 * Math.sin(a)} stroke="#33342f" strokeWidth={3} />;
          })}
          <line x1={1630} y1={708} x2={1598} y2={736} stroke="#222" strokeWidth={5} strokeLinecap="round" />
          <circle cx={1630} cy={708} r={8} fill="#333" />
        </svg>
        <Etiket t={t} bas={tPrac} metin="A SIMPLE CHECK" capa={[900, 900]} konum={[420, 860]} renk={RENK.altin} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={tBlunt} satirlar={["MAY BLUNT IT"]} x={1840} y={200} boyut={100} hiza="sag" renkler={[RENK.koyuYesil]} bitis={b1} />
      <BaslikBlok t={t} bas={tNot} satirlar={["OR MAY NOT"]} x={1840} y={320} boyut={100} hiza="sag" renkler={[RENK.mercan]} bitis={b1} />
      <BaslikBlok t={t} bas={tGroup} satirlar={["WHICH GROUP", "ARE YOU?"]} x={1840} y={190} boyut={100} hiza="sag" />
      <Ikon t={t} bas={tGroup + 0.4} ad="soru" x={1200} y={250} boyut={110} zemin={RENK.altin} />
    </>
  );
};

export default S21;
