import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const KUTU = [
  { x: 1430, sayi: "130", ad: "ON TOP", ifade: "130", renk: RENK.mercan },
  { x: 1745, sayi: "80", ad: "ON THE BOTTOM", ifade: "80", renk: RENK.koyuYesil },
];

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [so, ao] = pop(t, K(0, "or 80"), 0.45);
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 36, 1820])}>
        {/* cihazdaki anlamsız yazı cihaz rengiyle kapatılır */}
        <div style={{ position: "absolute", left: 378, top: 490, width: 122, height: 44, borderRadius: 16, background: "#858783",
          transform: "rotate(-17deg)", boxShadow: "0 0 7px 5px #858783" }} />
        <Etiket t={t} bas={K(0, "guideline")} capa={[470, 600]} konum={[360, 300]} renk={RENK.lacivert} metin="HOME MONITOR" bitis={K(0, "130") - 0.3} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2025")} y={130} />}
      <Baslik t={t} bas={K(0, "stage 1")} metin="STAGE 1" x={1587} y={230} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "high blood pressure")} metin="high blood pressure begins at" x={1587} y={320} hiza="orta" boyut={34} genislik={700} />
      {KUTU.map((k) => {
        const [sc, al] = pop(t, K(0, k.ifade), 0.55);
        return (
          <div key={k.sayi} style={{ position: "absolute", left: k.x - 140, top: 420, width: 280, height: 260, boxSizing: "border-box",
            textAlign: "center", background: "#FCF8EC", border: `5px solid ${k.renk}`, borderRadius: 30, opacity: al,
            transform: `scale(${sc})`, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 132, lineHeight: 1.35, color: k.renk }}>{k.sayi}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{k.ad}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1587, top: 550, transform: `translate(-50%,-50%) scale(${so})`, opacity: ao,
        fontFamily: ANTON, fontSize: 40, color: "#fff", background: RENK.altin, borderRadius: 999, padding: "4px 18px" }}>OR</div>
      <Not t={t} bas={K(0, "on the bottom") + 0.5} metin="mm Hg, either number" x={1587} y={715} hiza="orta" boyut={32} genislik={700} />
    </>
  );
};

export default S10;
