// Sahne 14 — 2014 güncellemesi: tüm prostat kanserlerinde bağlantı zayıf (yaklaşık %9).
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(1, "For prostate") - 0.3;
  const kutular = [
    { bas: K(0, "2014"), ust: "LOOKED AGAIN", buyuk: "2014" },
    { bas: K(0, "50,000"), ust: "NEARLY", buyuk: "50,000 MEN" },
    { bas: K(0, "2010"), ust: "DATA THROUGH", buyuk: "2010" },
  ];
  const [sc, al] = pop(t, K(1, "barely"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 10, 1880], [10, 30, 1790])}>
        {/* kitap sırtındaki sahte yazı: boş deri etiket */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M187 581 Q215 585 249 603 L239 675 Q208 668 178 653 Z" fill="#231f1a" />
          <path d="M186 590 Q214 595 247 612 M180 644 Q208 659 240 665" fill="none" stroke="#a8884e" strokeWidth={3} />
        </svg>
        <Etiket t={t} bas={K(0, "data")} bitis={gecis} capa={[660, 280]} konum={[300, 260]} metin="MORE YEARS OF DATA" renk={RENK.altin} />
      </Kamera>
      {kutular.map((k, i) => {
        const a = eout(ilerle(t, k.bas, 0.5)) * sol(t, gecis);
        return (
          <div key={k.buyuk} style={{ position: "absolute", left: 1220, top: 200 + i * 220, width: 560, opacity: a,
            transform: `translateX(${(1 - a) * 30}px)`, background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 24,
            padding: "14px 0 18px", textAlign: "center" }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: RENK.altin }}>{k.ust}</div>
            <div style={{ fontFamily: ANTON, fontSize: 84, lineHeight: "100px", color: RENK.lacivert }}>{k.buyuk}</div>
          </div>
        );
      })}
      <BaslikBlok t={t} bas={K(1, "For prostate")} satirlar={["ALL CANCERS"]} x={1500} y={240} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "9 percent")} vurgu="–9%" not="a weak, borderline link" x={1500} y={350} genislik={480} boyut={170} />
      <div style={{ position: "absolute", left: 1525, top: 700, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 28,
        letterSpacing: 1 }}>BARELY DISTINGUISHABLE FROM CHANCE</div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S14;
