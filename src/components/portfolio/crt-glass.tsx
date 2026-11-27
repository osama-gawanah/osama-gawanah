import { useId } from "react";
import styles from "./crt.module.css";

export function CrtGlass() {
  const prefix = useId().replace(/:/g, "");
  return (
    <div className={styles.glass} aria-hidden="true"><i className={styles.haze}></i><i className={styles.lines}></i><i className={styles.roll}></i><svg className={[styles.bezel, styles.wide].join(" ")} viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={prefix + "-wide-h"} x1="0" x2="1" y1="0" y2="0"><stop offset=".08" stopColor="#fff" stopOpacity="0"/><stop offset=".5" stopColor="#d9d4ca" stopOpacity=".75"/><stop offset=".92" stopColor="#fff" stopOpacity="0"/></linearGradient>
          <linearGradient id={prefix + "-wide-v"} x1="0" x2="0" y1="0" y2="1"><stop offset=".1" stopColor="#8d7f70" stopOpacity=".1"/><stop offset=".3" stopColor="#8d7f70" stopOpacity=".62"/><stop offset=".7" stopColor="#8d7f70" stopOpacity=".62"/><stop offset=".92" stopColor="#8d7f70" stopOpacity=".12"/></linearGradient>
        </defs>
        <path className={styles.body} fillRule="evenodd" d="M-4-4H1604V1954H-4ZM250 66C600 50 1000 50 1350 66C1468 72 1526 122 1538 232C1552 362 1552 538 1538 668C1526 778 1468 828 1350 834C1000 850 600 850 250 834C132 828 74 778 62 668C48 538 48 362 62 232C74 122 132 72 250 66Z"/>
        <path className={styles.sheen} d="M240 46C600 30 1000 30 1360 46C1486 52 1546 106 1558 226C1572 360 1572 540 1558 674C1546 794 1486 848 1360 854C1000 870 600 870 240 854C114 848 54 794 42 674C28 540 28 360 42 226C54 106 114 52 240 46Z" stroke={"url(#" + prefix + "-wide-v)"}/>
        <path className={styles.line} d="M240 46C600 30 1000 30 1360 46C1486 52 1546 106 1558 226C1572 360 1572 540 1558 674C1546 794 1486 848 1360 854C1000 870 600 870 240 854C114 848 54 794 42 674C28 540 28 360 42 226C54 106 114 52 240 46Z" stroke={"url(#" + prefix + "-wide-v)"}/>
        <path className={[styles.line, styles.rim].join(" ")} d="M200 10C600 -2 1000 -2 1400 10C1530 18 1580 74 1592 200C1602 360 1602 540 1592 700C1580 826 1530 882 1400 890C1000 902 600 902 200 890C70 882 20 826 8 700C-2 540 -2 360 8 200C20 74 70 18 200 10Z" stroke={"url(#" + prefix + "-wide-h)"}/>
        <path className={[styles.line, styles.lip].join(" ")} d="M250 66C600 50 1000 50 1350 66C1468 72 1526 122 1538 232C1552 362 1552 538 1538 668C1526 778 1468 828 1350 834C1000 850 600 850 250 834C132 828 74 778 62 668C48 538 48 362 62 232C74 122 132 72 250 66Z" stroke={"url(#" + prefix + "-wide-v)"}/>
        <path className={styles.scratches} d="M284 116L276 164M302 404L298 430M1408 742L1338 806M1372 770L1362 780M1180 118L1168 128"/>
      </svg><svg className={[styles.bezel, styles.tall].join(" ")} viewBox="0 0 900 1950" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={prefix + "-tall-h"} x1="0" x2="1" y1="0" y2="0"><stop offset=".08" stopColor="#fff" stopOpacity="0"/><stop offset=".5" stopColor="#d9d4ca" stopOpacity=".75"/><stop offset=".92" stopColor="#fff" stopOpacity="0"/></linearGradient>
          <linearGradient id={prefix + "-tall-v"} x1="0" x2="0" y1="0" y2="1"><stop offset=".1" stopColor="#8d7f70" stopOpacity=".1"/><stop offset=".3" stopColor="#8d7f70" stopOpacity=".62"/><stop offset=".7" stopColor="#8d7f70" stopOpacity=".62"/><stop offset=".92" stopColor="#8d7f70" stopOpacity=".12"/></linearGradient>
        </defs>
        <path className={styles.body} fillRule="evenodd" d="M-4-4H1604V1954H-4ZM150 40C350 28 550 28 750 40C832 44 866 80 870 158C882 600 882 1350 870 1792C866 1870 832 1906 750 1910C550 1922 350 1922 150 1910C68 1906 34 1870 30 1792C18 1350 18 600 30 158C34 80 68 44 150 40Z"/>
        <path className={styles.sheen} d="M142 26C350 14 550 14 758 26C844 30 880 68 884 152C896 600 896 1350 884 1798C880 1882 844 1920 758 1924C550 1936 350 1936 142 1924C56 1920 20 1882 16 1798C4 1350 4 600 16 152C20 68 56 30 142 26Z" stroke={"url(#" + prefix + "-tall-v)"}/>
        <path className={styles.line} d="M142 26C350 14 550 14 758 26C844 30 880 68 884 152C896 600 896 1350 884 1798C880 1882 844 1920 758 1924C550 1936 350 1936 142 1924C56 1920 20 1882 16 1798C4 1350 4 600 16 152C20 68 56 30 142 26Z" stroke={"url(#" + prefix + "-tall-v)"}/>
        <path className={[styles.line, styles.rim].join(" ")} d="M130 8C350 -2 550 -2 770 8C860 12 892 54 896 146C904 600 904 1350 896 1804C892 1896 860 1938 770 1942C550 1952 350 1952 130 1942C40 1938 8 1896 4 1804C-4 1350 -4 600 4 146C8 54 40 12 130 8Z" stroke={"url(#" + prefix + "-tall-h)"}/>
        <path className={[styles.line, styles.lip].join(" ")} d="M150 40C350 28 550 28 750 40C832 44 866 80 870 158C882 600 882 1350 870 1792C866 1870 832 1906 750 1910C550 1922 350 1922 150 1910C68 1906 34 1870 30 1792C18 1350 18 600 30 158C34 80 68 44 150 40Z" stroke={"url(#" + prefix + "-tall-v)"}/>
        <path className={styles.scratches} d="M130 300L120 360M740 1650L680 1730M712 1690L700 1704M760 240L748 254"/>
      </svg></div>
  );
}
