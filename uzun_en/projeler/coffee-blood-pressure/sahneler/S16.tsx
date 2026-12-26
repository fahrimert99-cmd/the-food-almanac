// Sahne 16 — yalnızca 15 gönüllü: bir ipucu; alışkanlık da önemli olabilir.
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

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

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t15 = K(0, "15"), tClue = K(0, "clue"), tHabit = K(1, "your habit"), tCup = K(1, "in the cup");
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1760])}>
        <Etiket t={t} bas={tHabit} metin="YOUR HABIT" capa={[690, 705]} konum={[260, 640]} renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={tCup} metin="WHAT'S IN THE CUP" capa={[1068, 535]} konum={[1420, 640]} renk={RENK.altin} boyut={34} />
      </Kamera>
      <VurguRozet t={t} bas={t15} vurgu="15" not="young, healthy volunteers" x={1540} y={160} boyut={150} genislik={420} />
      <P t={t} bas={tClue} metin="TREAT IT AS A CLUE" x={1540} y={480} boyut={34} />
    </>
  );
};

export default S16;
