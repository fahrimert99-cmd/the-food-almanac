import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ekran koordinatında yaylanarak gelen hap (merkez x,y)
const PopHap: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, x, y, metin, renk = RENK.yesil, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Sahne 38 — federal rehber kırmızı ete daha sıcak; Harvard eleştirisi.
const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const th = K(1, "Harvard");
  const a = eout(ilerle(t, th, 0.5));
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1810])}>
        {/* masanın sağ kenarındaki keskin kesiği kâğıda yumuşat */}
        <div style={{ position: "absolute", left: 960, top: 0, width: 200, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0%, ${kagit(1)} 55%, ${kagit(1)} 75%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "protein")} capa={[500, 520]} konum={[900, 140]} metin="PROTEIN FOODS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1510} y={180} boyut={116} hiza="orta" />
      <PopHap t={t} bas={K(0, "Dietary")} x={1510} y={430} metin="DIETARY GUIDELINES · 2026" renk={RENK.lacivert} />
      <PopHap t={t} bas={K(0, "friendlier")} x={1510} y={520} metin="FRIENDLIER TO RED MEAT" renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1510, top: 640, width: 600, opacity: a, transform: `translate(-50%, ${(1 - a) * 16}px)`,
        background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 26, padding: "20px 24px", textAlign: "center",
        fontFamily: INTER, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontWeight: 800, fontSize: 30, letterSpacing: 2 }}>HARVARD NUTRITION EXPERTS</div>
        <div style={{ fontWeight: 600, fontSize: 36, marginTop: 8, opacity: eout(ilerle(t, K(1, "criticized"), 0.4)) }}>
          criticized the message as <b style={{ opacity: eout(ilerle(t, K(1, "mixed"), 0.3)) }}>mixed</b>
        </div>
      </div>
    </>
  );
};

export default S38;
