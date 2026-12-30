import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Yatay karşılaştırma: iki tuzlu ons ile günlük ideal sınır
const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cubuk = (y: number, ad: string, metin: string, oran: number, bas: number, renk: string) => {
    const a = eout(ilerle(t, bas, 0.4));
    const p = eout(ilerle(t, bas, 1.0));
    return (
      <div style={{ position: "absolute", left: 250, top: y, height: 70, opacity: a, display: "flex", alignItems: "center" }}>
        <div style={{ width: 430, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, textAlign: "right", paddingRight: 28 }}>{ad}</div>
        <div style={{ width: 750 * oran * p, height: 54, borderRadius: 10, background: renk }} />
        <div style={{ marginLeft: 22, fontFamily: ANTON, fontSize: 58, color: renk, whiteSpace: "nowrap" }}>{metin}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        {/* kaşık sapındaki sahte yazıyı örten ahşap yama */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="rotate(-22 1640 476)">
            <ellipse cx={1640} cy={476} rx={44} ry={17} fill="#C3AA94" />
            <path d="M1606 481 q34 6 68 0 M1614 470 h40" stroke="#8A7060" strokeWidth={2} fill="none" />
          </g>
        </svg>
        <Etiket renk={RENK.yesil} t={t} bas={K(0, "salted ounces")} metin="SALTED" capa={[1200, 640]} konum={[1550, 800]} />
      </Kamera>
      {cubuk(112, "TWO SALTED OUNCES", "≈240 mg", 240 / 1500, K(0, "240") - 0.1, RENK.mercan)}
      {cubuk(192, "IDEAL DAILY LIMIT", "1,500 mg", 1, K(1, "ideal"), RENK.lacivert)}
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S49;
