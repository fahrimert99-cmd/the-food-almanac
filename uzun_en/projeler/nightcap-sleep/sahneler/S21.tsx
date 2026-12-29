// Sahne 21 — altıncı gece: solda kadehler, sağda gece sayacı.
import React from "react";
import { BaslikBlok, INTER, ANTON, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCalisma = K(1, "small study"), tDoz = K(1, "moderate bedtime"), tIyi = K(1, "improved sleep");
  const tAlti = K(2, "sixth night"), tYok = K(2, "gone");
  const [sc, al] = pop(t, tCalisma, 0.5);
  const aI = eout(ilerle(t, tIyi, 0.5));
  const aY = eout(ilerle(t, tYok, 0.5));
  const x0 = 1340;
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [15, 15, 1860])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "second catch")} bitis={tAlti - 0.3} metin="A SECOND CATCH" x={x0} y={170} boyut={40} agirlik={800} renk={RENK.altin} />
      <div style={{ position: "absolute", left: x0, top: 250, width: 520, transform: `scale(${sc})`, opacity: al,
        fontFamily: INTER, fontWeight: 800, fontSize: 32, lineHeight: 1.45, color: RENK.lacivert }}>
        SMALL STUDY<br />AGES 21–55, WITH INSOMNIA
        <div style={{ color: RENK.gri, fontSize: 28, opacity: eout(ilerle(t, tDoz, 0.5)) }}>moderate bedtime dose</div>
      </div>
      {/* altı gece: ilk gece yeşil (iyileşme), altıncı gece boş */}
      {Array.from({ length: 6 }, (_, i) => {
        const [sd, ad] = pop(t, tDoz + i * 0.12, 0.4);
        const yesil = i === 0 && aI > 0;
        const son = i === 5 && t >= tAlti;
        return (
          <div key={i} style={{ position: "absolute", left: x0 + i * 84, top: 470, width: 70, height: 70, borderRadius: "50%",
            transform: `scale(${sd})`, opacity: ad, background: yesil ? RENK.yesil : son ? RENK.mercan : RENK.kagitAcik,
            border: `3px solid ${son ? RENK.mercan : RENK.lacivert}`, color: yesil || son ? "#fff" : RENK.lacivert,
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 34, boxSizing: "border-box" }}>{i + 1}</div>
        );
      })}
      <div style={{ position: "absolute", left: x0, top: 560, opacity: aI, fontFamily: INTER, fontWeight: 800, fontSize: 28,
        color: RENK.koyuYesil }}>AT FIRST: BETTER SLEEP</div>
      <BaslikBlok t={t} bas={tAlti} satirlar={s.meta.baslik?.satirlar ?? ["BY NIGHT 6"]} x={x0} y={690} boyut={100} renkler={[RENK.mercan]} />
      <div style={{ position: "absolute", left: x0, top: 770, width: 540, opacity: aY, fontFamily: INTER, fontWeight: 600,
        fontSize: 34, color: RENK.lacivert }}>{s.meta.baslik?.not}</div>
    </>
  );
};

export default S21;
