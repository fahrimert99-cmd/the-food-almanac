import React from "react";
import { ANTON, AbsoluteFill, BaslikBlok, Etiket, Hap, INTER, Ikon, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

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

// Sahne 33 — denemeler kalp krizini ölçmez; 30 yıllık kohort.
const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(1, "long-term") - 0.3;
  const pc = eout(ilerle(t, K(1, "followed"), 1.6));
  const satir = (y: number, ad: string, bas: number) => {
    const a = eout(ilerle(t, bas, 0.4)) * (1 - ilerle(t, gecis, 0.35));
    return (
      <div style={{ position: "absolute", left: 1240, top: y, opacity: a, fontFamily: ANTON, fontSize: 64, lineHeight: "90px",
        color: RENK.lacivert, whiteSpace: "nowrap" }}>{ad}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1810])}>
        <Etiket t={t} bas={K(1, "research")} capa={[560, 640]} konum={[1000, 885]} metin="LONG-TERM RESEARCH" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={3.5} />
      {satir(300, "CHOLESTEROL", K(0, "cholesterol"))}
      <Ikon t={t} bas={K(0, "cholesterol") + 0.2} ad="onay" x={1765} y={345} bitis={gecis} />
      {satir(430, "HEART ATTACKS", K(0, "not"))}
      <Ikon t={t} bas={K(0, "heart")} ad="carpi" x={1765} y={475} zemin={RENK.mercan} bitis={gecis} />
      <div style={{ position: "absolute", left: 1490, top: 235, transform: "translateX(-50%)", fontFamily: INTER, fontWeight: 800,
        fontSize: 28, letterSpacing: 6, color: RENK.altin, whiteSpace: "nowrap",
        opacity: eout(ilerle(t, 0.1, 0.4)) * (1 - ilerle(t, gecis, 0.35)) }}>TRIALS MEASURE</div>
      <PopHap t={t} bas={K(1, "Harvard")} x={1490} y={240} metin="HARVARD STUDY" renk={RENK.mercan} boyut={34} />
      <BaslikBlok t={t} bas={K(1, "43,000")} satirlar={["43,000"]} x={1490} y={390} boyut={170} hiza="orta" renkler={[RENK.koyuYesil]} />
      <PopHap t={t} bas={K(1, "male")} x={1490} y={530} metin="MALE HEALTH PROFESSIONALS" />
      <BaslikBlok t={t} bas={K(1, "30")} satirlar={s.meta.baslik!.satirlar} x={1490} y={690} boyut={130} hiza="orta" renkler={[RENK.lacivert]} />
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div style={{ position: "absolute", left: 1220, top: 800, width: 540 * pc, height: 10, borderRadius: 5, background: RENK.altin }} />
      </AbsoluteFill>
    </>
  );
};

export default S33;
