// Sahne 6 — kireçlenmede kıkırdak aşınır; toz "yedek parça" gibi görünür.
import React from "react";
import { Baslik, Etiket, GorselKart, Hap, Kamera, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tToz = K(1, "powder");
  const [sm, am] = pop(t, K(0, "most common"), 0.5);
  const am2 = am * sol(t, c[1].bas - 0.1);
  const tYedek = K(1, "replacement");
  const [sy, ay] = pop(t, tYedek, 0.5);
  const pOk = eout(ilerle(t, tYedek - 0.2, 0.6));
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 17, 1860])}>
        {/* ortadaki anlamsız daire kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 963 - 200, top: 508 - 200, width: 400, height: 400,
          background: `radial-gradient(circle, ${kagit(1)} 0%, ${kagit(1)} 74%, ${kagit(0)} 92%)` }} />
        <Etiket t={t} bas={K(0, "cartilage")} bitis={tToz - 0.2} capa={[500, 440]} konum={[500, 180]} metin="CARTILAGE" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "wears")} capa={[1330, 520]} konum={[950, 720]} metin="GRADUAL WEAR" renk={RENK.mercan} boyut={32} bitis={tToz - 0.2} />
        <Etiket t={t} bas={K(0, "joint changes")} capa={[1480, 800]} konum={[960, 870]} metin="THE JOINT CHANGES" renk={RENK.lacivert} boyut={30} bitis={tToz - 0.2} />
      </Kamera>
      <Baslik t={t} bas={K(0, "osteoarthritis")} metin="OSTEOARTHRITIS" x={960} y={68} boyut={70} hiza="orta" renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 960, top: 430, transform: `translate(-50%, -50%) scale(${sm})`, opacity: am2,
        textAlign: "center", width: 340 }}>
        <div style={{ display: "inline-block" }}><Hap metin="MOST COMMON" renk={RENK.altin} boyut={26} /></div>
        <div style={{ marginTop: 14, display: "inline-block" }}><Hap metin="ARTHRITIS" renk={RENK.altin} boyut={26} /></div>
      </div>
      <GorselKart t={t} bas={tToz} gorsel="tam/04" kirp={[500, 600, 940, 930]} x={960} y={500} w={320} h={240} aci={-3} etiket="COLLAGEN" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {pOk > 0 && (
          <g>
            <path d={`M 960 690 Q 1060 ${690 + 90 * pOk} ${960 + 280 * pOk} ${690}`} fill="none" stroke={RENK.altin} strokeWidth={8}
              strokeDasharray="16 12" strokeLinecap="round" />
            {pOk > 0.95 && <polygon points="1262,672 1232,678 1250,704" fill={RENK.altin} />}
          </g>
        )}
      </svg>
      <div style={{ position: "absolute", left: 960, top: 830, transform: `translate(-50%, -50%) scale(${sy})`, opacity: ay }}>
        <Hap metin="REPLACEMENT PART?" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S06;
