// Sahne 14 — üç hafta önce meyveli şekerden meyan kökülüye geçiş; potasyum çok düşük; hayatını kaybetti.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// takvimdeki bozuk yazı ve sayılar: kâselerin dışındaki takvim tümüyle kâğıt rengiyle örtülür
const KASELER = "157,500 200,487 247,477 313,467 349,469 320,413 296,360 309,320 349,287 424,227 493,207 553,176 600,169 637,193 660,227 727,253 767,296 807,309 860,357 840,400 833,480 807,560 853,547 900,560 960,571 1020,557 1067,587 1120,633 1153,653 1143,673 1144,720 1120,780 1087,853 1067,887 1007,927 1000,953 933,973 853,971 793,947 787,920 733,873 693,800 667,767 627,807 560,847 527,860 453,887 347,880 307,853 213,780 180,707 160,587 173,560";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tKotu = c[1].bas - 0.1;
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <mask id="kaseMaske">
              <rect width={1920} height={1080} fill="#fff" />
              <polygon points={KASELER} fill="#000" />
            </mask>
          </defs>
          <g mask="url(#kaseMaske)">
            <rect x={40} y={20} width={1200} height={1040} fill="#FBF9EC" />
          </g>
          {/* çokgenin içinde kalan takvim çizgisi artıkları */}
          <rect x={402} y={214} width={46} height={30} fill="#FBF9EC" />
          <rect x={174} y={642} width={18} height={14} fill="#FBF9EC" />
          <rect x={212} y={768} width={24} height={10} fill="#FBF9EC" />
          {/* kâselerin altına yumuşak gölge */}
          {[[420, 890, 190], [995, 975, 190]].map(([cx, cy, rx]) => (
            <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={18} fill="#302822" opacity={0.12} />
          ))}
        </svg>
        <Etiket t={t} bas={K(0, "fruit-flavored candy")} bitis={tKotu} capa={[700, 330]} konum={[1330, 560]} metin="FRUIT-FLAVORED" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "licorice-flavored")} bitis={tKotu} capa={[1000, 700]} konum={[1420, 760]} metin="LICORICE-FLAVORED" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "switched") - 0.2} satirlar={["THE SWITCH"]} x={1520} y={170} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "Three weeks")} vurgu="3 WEEKS" not="earlier" x={1520} y={260} genislik={440} />
      <VurguRozet t={t} bas={K(1, "potassium")} vurgu="LOW K⁺" not="potassium dangerously low" x={1520} y={520} genislik={460}
        renk={RENK.mercan} />
      <Not t={t} bas={K(1, "despite intensive care")} metin="Despite intensive care, he died." x={1520} y={790} hiza="orta" boyut={36}
        agirlik={800} />
    </>
  );
};

export default S14;
