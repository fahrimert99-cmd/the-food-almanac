// Sahne 38: atılacaklar listesi; sert salam istisna; katkısız fıstık ezmesi
import React from "react";
import { AbsoluteFill, ANTON, Etiket, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const ATILACAK = [["lunch meats", "LUNCH MEATS"], ["bacon", "BACON"], ["hot dogs", "HOT DOGS"], ["leftovers", "COOKED LEFTOVERS"],
  ["peanut butter", "PEANUT BUTTER"], ["nuts", "NUTS"]];

const baslik: React.CSSProperties = { position: "absolute", left: 1350, width: 530, top: 130, textAlign: "center",
  fontFamily: ANTON, fontSize: 60, lineHeight: 1.15 };

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSalam = K(1, "Hard salami"), tFis = K(2, "Peanut butter");
  const aBas = eout(ilerle(t, K(0, "discard"), 0.4)) * sol(t, tSalam - 0.3);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={tSalam} bitis={tFis - 0.2} capa={[430, 500]} konum={[300, 250]} metin="HARD SALAMI" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "scrubbed")} bitis={tFis - 0.2} capa={[690, 750]} konum={[960, 870]} metin="SCRUB OFF SURFACE MOLD" renk={RENK.yesil} />
        <Etiket t={t} bas={tFis} capa={[995, 450]} konum={[520, 280]} metin="PEANUT BUTTER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "without preservatives")} capa={[1130, 500]} konum={[1610, 420]} metin="NO PRESERVATIVES" renk={RENK.mercan} />
      </Kamera>
      {/* ilk cümle: sayılan yiyecekler, sağ üstte iki sütun */}
      <AbsoluteFill style={{ opacity: sol(t, tSalam - 0.3) }}>
        <div style={{ ...baslik, color: RENK.mercan, opacity: aBas }}>ALSO DISCARD<br />IF MOLDY</div>
        {ATILACAK.map(([ifade, ad], i) => {
          const [sc, al] = pop(t, K(0, ifade), 0.4);
          return (
            <div key={ad} style={{ position: "absolute", left: 1350 + (i % 2) * 265, top: 290 + Math.floor(i / 2) * 68, width: 250,
              textAlign: "center", opacity: al, transform: `scale(${sc})`, background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`,
              borderRadius: 999, padding: "10px 0", fontFamily: INTER, fontWeight: 800, fontSize: 21, color: RENK.murekkep }}>{ad}</div>
          );
        })}
      </AbsoluteFill>
      <div style={{ ...baslik, color: RENK.koyuYesil, opacity: eout(ilerle(t, K(1, "exceptions"), 0.4)) * sol(t, tFis - 0.2) }}>EXCEPTIONS</div>
      <Not t={t} bas={K(1, "country ham")} bitis={tFis - 0.2} metin="Hard salami and dry-cured country ham" x={1615} y={230} boyut={36}
        agirlik={800} hiza="orta" genislik={460} />
      <div style={{ ...baslik, color: RENK.mercan, opacity: eout(ilerle(t, K(2, "especially"), 0.4)) }}>ESPECIALLY<br />AT RISK</div>
    </>
  );
};

export default S38;
