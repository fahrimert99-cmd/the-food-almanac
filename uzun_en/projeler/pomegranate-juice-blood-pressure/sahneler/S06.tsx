// Sahne 6 — AHA eşikleri: normal, 1. evre, 2. evre.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Satir: React.FC<{ t: number; bas: number; y: number; h: number; ust: string; deger: string; degerBas: number; alt: string;
  altBas: number; renk: string; boyut: number }> = ({ t, bas, y, h, ust, deger, degerBas, alt, altBas, renk, boyut }) => {
  const [sc, al] = pop(t, bas, 0.55);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1250, top: y, width: 610, height: h, opacity: al, transform: `scale(${sc})`, textAlign: "center",
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <div style={{ paddingTop: 14, fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: ANTON, fontSize: boyut, lineHeight: 1.2, color: renk, opacity: eout(ilerle(t, degerBas, 0.4)) }}>{deger}</div>
      <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 28, color: RENK.lacivert, opacity: eout(ilerle(t, altBas, 0.4)) }}>{alt}</div>
    </div>
  );
};

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [40, 0, 1920], [90, 50, 1780])} sinirla={false}>
        <Etiket t={t} bas={K(0, "reading")} capa={[570, 510]} konum={[880, 280]} metin="A READING" renk={RENK.lacivert} boyut={34} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "American") - 0.2, 0.6))} genislik={780} opak={0.9} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "American")} />}
      <Satir t={t} bas={K(0, "normal")} y={130} h={210} ust="NORMAL" deger="UNDER 120/80" degerBas={K(0, "120")}
        alt="top over bottom" altBas={K(0, "over")} renk={RENK.yesil} boyut={84} />
      <Satir t={t} bas={K(1, "Stage 1")} y={370} h={290} ust="HIGH STARTS AT · STAGE 1" deger="130 OR 80" degerBas={K(1, "130")}
        alt="130 on top or 80 on the bottom" altBas={K(1, "80 on")} renk={RENK.altin} boyut={136} />
      <Satir t={t} bas={K(1, "stage 2")} y={690} h={210} ust="STAGE 2" deger="140 OR 90" degerBas={K(1, "140")}
        alt="top or bottom" altBas={K(1, "or 90")} renk={RENK.mercan} boyut={84} />
    </>
  );
};

export default S06;
