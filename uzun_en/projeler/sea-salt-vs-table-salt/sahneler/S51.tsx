// Sahne 51: 3. adım — Besin Değerleri etiketi: %5 düşük, %20 yüksek.
import React from "react";
import { Baslik, Kamera, INTER, ANTON, RENK, SP, kameraYolu, kelimeZamani, pop, eout, ilerle } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOk = K(2, "Five percent"), tHi = K(3, "Twenty percent");
  const Satir = ({ bas, vurgu, ad, renk, y }: { bas: number; vurgu: string; ad: string; renk: string; y: number }) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: 1040, top: y, width: 760, height: 170, opacity: al, transform: `scale(${sc})`,
        display: "flex", alignItems: "center", gap: 34, background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 30,
        paddingLeft: 40, boxSizing: "border-box", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <span style={{ fontFamily: ANTON, fontSize: 110, color: renk, width: 250 }}>{vurgu}</span>
        <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert, lineHeight: 1.25, whiteSpace: "pre" }}>{ad}</span>
      </div>
    );
  };
  const aN = eout(ilerle(t, K(2, "daily value"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        {/* kraker kutusundaki bozuk yazı örtülür */}
        <div style={{ position: "absolute", left: 662, top: 794, width: 106, height: 34, background: "#F1EEE6", borderRadius: 12,
          transform: "rotate(29deg)", boxShadow: "0 0 6px 4px #F1EEE6" }} />
      </Kamera>
      <Baslik t={t} bas={0.05} metin="STEP 3" x={1042} y={190} boyut={34} renk={RENK.altin} font="inter" aralik={7} />
      <Baslik t={t} bas={K(1, "Read")} metin="NUTRITION FACTS" x={1038} y={280} boyut={84} renk={RENK.lacivert} />
      <Satir bas={tOk} y={380} vurgu="5%" ad={"OR LESS\nLOW IN SODIUM"} renk={RENK.yesil} />
      <Satir bas={tHi} y={590} vurgu="20%" ad={"OR MORE\nHIGH"} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1040, top: 800, width: 760, textAlign: "center", opacity: aN, fontFamily: INTER,
        fontWeight: 600, fontSize: 30, color: RENK.lacivert }}>Daily value, per serving</div>
    </>
  );
};

export default S51;
