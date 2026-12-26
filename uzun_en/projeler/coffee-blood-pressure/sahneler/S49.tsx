// Sahne 49 — azaltmak için: kafeinsiz ya da yarı yarıya, kademeli
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tAz = K(1, "step down"), tSon = K(2, "noticeably");
  const aG = eout(ilerle(t, tAz, 0.5));
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 60, 1780])}>
        <Etiket t={t} bas={K(0, "decaf")} capa={[900, 520]} konum={[960, 220]} metin="DECAF" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "regular")} capa={[350, 520]} konum={[350, 220]} metin="REGULAR" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={830} />
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1520} y={180} boyut={120} hiza="orta" />
      <Not t={t} bas={1.0} metin={b.not!} x={1520} y={260} hiza="orta" genislik={600} />
      <Not t={t} bas={K(0, "only a few")} bitis={K(1, "Or mix") - 0.2} metin="Decaf: only a few milligrams per cup" x={1520} y={430} hiza="orta" genislik={520} boyut={40} />
      <div style={{ position: "absolute", left: 1520, top: 380, transform: "translateX(-50%)", whiteSpace: "nowrap", fontFamily: ANTON, fontSize: 76,
        color: RENK.koyuYesil, opacity: eout(ilerle(t, K(1, "half regular"), 0.5)) * sol(t, tAz - 0.2) }}>½ + ½</div>
      {/* temsili merdiven: sayı yok */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aG }}>
        {[260, 190, 130].map((h, i) => {
          const p = eout(ilerle(t, tAz + i * 0.35, 0.6));
          return <rect key={i} x={1310 + i * 150} y={720 - h * p} width={120} height={h * p} rx={10} fill={i === 2 ? RENK.koyuYesil : RENK.yesil} />;
        })}
        <line x1={1280} x2={1760} y1={720} y2={720} stroke={RENK.murekkep} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: 1520, top: 750, transform: "translateX(-50%)", opacity: aG, whiteSpace: "nowrap",
        textAlign: "center", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert, fontSize: 32 }}>
        STEP DOWN GRADUALLY
        <div style={{ fontSize: 20, letterSpacing: 3, color: RENK.altin }}>ILLUSTRATIVE</div>
      </div>
      <Not t={t} bas={tSon} metin="Same ritual, less caffeine" x={1520} y={870} hiza="orta" genislik={600} boyut={38} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S49;
