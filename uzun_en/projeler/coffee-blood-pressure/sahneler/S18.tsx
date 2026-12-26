// Sahne 18 — vücut kafeine alışır mı? Daha büyük bir deney.
import React from "react";
import { BaslikBlok, Hap, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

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

// Küçük fincanlar (saat yönünde); deney anlatılırken sırayla halkalanır.
const FINCAN: [number, number][] = [[960, 200], [1293, 292], [1428, 522], [1308, 760], [945, 868], [605, 762], [492, 525], [648, 290]];

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUsed = K(0, "get used"), tLarge = K(1, "larger experiment"), tOk = K(1, "University"), tTest = K(1, "put that");
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {FINCAN.map(([x, y], i) => {
            const a = eout(ilerle(t, tTest + i * 0.1, 0.4));
            return <ellipse key={i} cx={x} cy={y + 14} rx={132} ry={94} fill="none" stroke={RENK.altin} strokeWidth={6}
              strokeDasharray="16 11" opacity={a} />;
          })}
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={tUsed} satirlar={["USED", "TO IT?"]} x={60} y={190} boyut={100} />
      <P t={t} bas={tLarge} metin="LARGER TEST" x={1690} y={160} />
      <Not t={t} bas={tOk} metin="University of Oklahoma" x={1730} y={880} hiza="orta" genislik={340} boyut={32} agirlik={800} />
    </>
  );
};

export default S18;
