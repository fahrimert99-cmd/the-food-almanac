// Sahne 46 — yükleme gerekmez: hızlı yol ile yavaş yol.
import React from "react";
import { ANTON, BaslikBlok, INTER, IkonYol, Kamera, RENK, SP, einout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; top: number; renk: string; buyuk: string; alt: string; children?: React.ReactNode }> = ({
  t, bas, top, renk, buyuk, alt, children,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 1220, top, width: 620, height: 210, transform: `scale(${sc})`, opacity: al, boxSizing: "border-box",
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 26, padding: "14px 32px",
      boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ fontFamily: ANTON, fontSize: 78, lineHeight: 1.15, color: renk }}>{buyuk}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{alt}</div>
      {children}
    </div>
  );
};

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sx, ax] = pop(t, K(1, "isn't required"), 0.45);
  const dolum = einout(ilerle(t, K(2, "raises muscle stores"), K(2, "four weeks") - K(2, "raises muscle stores") + 0.4));
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 14, 1840])}>
        {/* takvimdeki sahte harf ve işaretleri örten yamalar */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={463} cy={109} rx={31} ry={32} fill="#E3DBD5" />
          <ellipse cx={654} cy={108} rx={17} ry={30} fill="#DDE0D5" />
          <ellipse cx={855} cy={229} rx={25} ry={25} fill="#F2EBE4" />
          <ellipse cx={996} cy={226} rx={22} ry={25} fill="#F5F1E9" />
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={0.25} satirlar={s.meta.baslik!.satirlar} x={1530} y={160} boyut={100} hiza="orta" />
      <Kart t={t} bas={K(0, "20 grams")} top={390} renk={RENK.gri} buyuk="20 g A DAY" alt="loading phase · about a week">
        <div style={{ position: "absolute", right: 24, top: 150, transform: `scale(${sx}) rotate(-6deg)`, opacity: ax, display: "flex",
          alignItems: "center", gap: 8, background: RENK.mercan, color: "#fff", borderRadius: 12, padding: "8px 16px",
          fontFamily: INTER, fontWeight: 800, fontSize: 24 }}>
          <IkonYol ad="carpi" boyut={26} renk="#fff" />NOT REQUIRED
        </div>
      </Kart>
      <Kart t={t} bas={K(2, "Three grams")} top={640} renk={RENK.yesil} buyuk="3 g A DAY" alt="more gradually · about 4 weeks">
        <div style={{ position: "absolute", left: 32, right: 32, bottom: 20, height: 18, borderRadius: 9, background: "#E5E0D2", overflow: "hidden" }}>
          <div style={{ width: `${dolum * 100}%`, height: "100%", background: RENK.yesil }} />
        </div>
      </Kart>
    </>
  );
};

export default S46;
