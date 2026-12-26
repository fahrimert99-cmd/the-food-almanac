// Sahne 15 — küçük İsviçre çalışması: kafeinsiz kahve de basıncı yükseltti.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ortalanmış, yaylanarak gelen hap.
const P: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.altin, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPic = K(0, "picture"), tSwiss = K(1, "tiny Swiss study"), tDecaf = K(1, "decaf coffee");
  const tRise = K(1, "raised pressure"), tWho = K(1, "people who");
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [40, 30, 1840], [90, 70, 1720])}>
        <Etiket t={t} bas={tDecaf} metin="DECAF COFFEE" capa={[640, 420]} konum={[470, 235]} renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={tRise} metin="PRESSURE UP" capa={[1425, 545]} konum={[1480, 300]} renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={tPic} satirlar={["NOT SO", "SIMPLE"]} x={1850} y={180} boyut={84} hiza="sag" bitis={tSwiss - 0.1} />
      <P t={t} bas={tSwiss} metin="TINY SWISS STUDY" x={960} y={130} />
      <P t={t} bas={tWho} metin="NOT USUAL COFFEE DRINKERS" x={960} y={905} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tSwiss} />}
    </>
  );
};

export default S15;
