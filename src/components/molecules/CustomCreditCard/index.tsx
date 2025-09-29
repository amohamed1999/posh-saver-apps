/* eslint-disable global-require */
import Img from "@/components/atoms/Image";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { horizontalScale, verticalScale } from "@/constants/Metrics";
import { Membership } from "@/apis/types/memberships";
import styles from "./style";

const CARD_LETTERS: Record<string, any> = {
  gold: {
    "0": require("../../../assets/images/gold-numbers/0.png"),
    "1": require("../../../assets/images/gold-numbers/1.png"),
    "2": require("../../../assets/images/gold-numbers/2.png"),
    "3": require("../../../assets/images/gold-numbers/3.png"),
    "4": require("../../../assets/images/gold-numbers/4.png"),
    "5": require("../../../assets/images/gold-numbers/5.png"),
    "6": require("../../../assets/images/gold-numbers/6.png"),
    "7": require("../../../assets/images/gold-numbers/7.png"),
    "8": require("../../../assets/images/gold-numbers/8.png"),
    "9": require("../../../assets/images/gold-numbers/9.png"),
    "/": require("../../../assets/images/gold-numbers/slash.png"),
    "-": require("../../../assets/images/gold-numbers/dash.png"),
    "'": require("../../../assets/images/gold-numbers/apostroph.png"),
    ".": require("../../../assets/images/gold-numbers/dot.png"),
    a: require("../../../assets/images/gold-numbers/a.png"),
    b: require("../../../assets/images/gold-numbers/b.png"),
    c: require("../../../assets/images/gold-numbers/c.png"),
    d: require("../../../assets/images/gold-numbers/d.png"),
    e: require("../../../assets/images/gold-numbers/e.png"),
    f: require("../../../assets/images/gold-numbers/f.png"),
    g: require("../../../assets/images/gold-numbers/g.png"),
    h: require("../../../assets/images/gold-numbers/h.png"),
    i: require("../../../assets/images/gold-numbers/i.png"),
    j: require("../../../assets/images/gold-numbers/j.png"),
    k: require("../../../assets/images/gold-numbers/k.png"),
    l: require("../../../assets/images/gold-numbers/l.png"),
    m: require("../../../assets/images/gold-numbers/m.png"),
    n: require("../../../assets/images/gold-numbers/n.png"),
    o: require("../../../assets/images/gold-numbers/o.png"),
    p: require("../../../assets/images/gold-numbers/p.png"),
    q: require("../../../assets/images/gold-numbers/q.png"),
    r: require("../../../assets/images/gold-numbers/r.png"),
    s: require("../../../assets/images/gold-numbers/s.png"),
    t: require("../../../assets/images/gold-numbers/t.png"),
    u: require("../../../assets/images/gold-numbers/u.png"),
    v: require("../../../assets/images/gold-numbers/v.png"),
    w: require("../../../assets/images/gold-numbers/w.png"),
    x: require("../../../assets/images/gold-numbers/x.png"),
    y: require("../../../assets/images/gold-numbers/y.png"),
    z: require("../../../assets/images/gold-numbers/z.png"),
  },
  silver: {
    "0": require("../../../assets/images/silver-numbers/0.png"),
    "1": require("../../../assets/images/silver-numbers/1.png"),
    "2": require("../../../assets/images/silver-numbers/2.png"),
    "3": require("../../../assets/images/silver-numbers/3.png"),
    "4": require("../../../assets/images/silver-numbers/4.png"),
    "5": require("../../../assets/images/silver-numbers/5.png"),
    "6": require("../../../assets/images/silver-numbers/6.png"),
    "7": require("../../../assets/images/silver-numbers/7.png"),
    "8": require("../../../assets/images/silver-numbers/8.png"),
    "9": require("../../../assets/images/silver-numbers/9.png"),
    "/": require("../../../assets/images/silver-numbers/slash.png"),
    "-": require("../../../assets/images/silver-numbers/dash.png"),
    "'": require("../../../assets/images/silver-numbers/apostroph.png"),
    ".": require("../../../assets/images/silver-numbers/dot.png"),
    a: require("../../../assets/images/silver-numbers/a.png"),
    b: require("../../../assets/images/silver-numbers/b.png"),
    c: require("../../../assets/images/silver-numbers/c.png"),
    d: require("../../../assets/images/silver-numbers/d.png"),
    e: require("../../../assets/images/silver-numbers/e.png"),
    f: require("../../../assets/images/silver-numbers/f.png"),
    g: require("../../../assets/images/silver-numbers/g.png"),
    h: require("../../../assets/images/silver-numbers/h.png"),
    i: require("../../../assets/images/silver-numbers/i.png"),
    j: require("../../../assets/images/silver-numbers/j.png"),
    k: require("../../../assets/images/silver-numbers/k.png"),
    l: require("../../../assets/images/silver-numbers/l.png"),
    m: require("../../../assets/images/silver-numbers/m.png"),
    n: require("../../../assets/images/silver-numbers/n.png"),
    o: require("../../../assets/images/silver-numbers/o.png"),
    p: require("../../../assets/images/silver-numbers/p.png"),
    q: require("../../../assets/images/silver-numbers/q.png"),
    r: require("../../../assets/images/silver-numbers/r.png"),
    s: require("../../../assets/images/silver-numbers/s.png"),
    t: require("../../../assets/images/silver-numbers/t.png"),
    u: require("../../../assets/images/silver-numbers/u.png"),
    v: require("../../../assets/images/silver-numbers/v.png"),
    w: require("../../../assets/images/silver-numbers/w.png"),
    x: require("../../../assets/images/silver-numbers/x.png"),
    y: require("../../../assets/images/silver-numbers/y.png"),
    z: require("../../../assets/images/silver-numbers/z.png"),
  },
};
function CardLetter({
  letterType,
  letter,
  customStyle,
}: {
  letterType: string;
  letter: string;
  customStyle?: any;
}) {
  return (
    <Img
      // eslint-disable-next-line import/no-dynamic-require, global-require
      source={CARD_LETTERS?.[letterType]?.[letter]}
      style={{
        width: horizontalScale(17),
        height: verticalScale(25),
        ...customStyle,
      }}
      contentFit="contain"
    />
  );
}

export default function CustomCreditCard({
  bgImage,
  isExternalImg = true,
  bgColor = "rgb(4, 13, 21)",
  // textColor1 = "rgb(255, 220, 96)",
  // textColor2 = "rgb(255, 255, 255)",
  // shadowColor = "rgba(0, 0, 0, 0.769)",
  // shadowWidth = 0,
  letterType = "gold",
  firstFourNums,
  secondFourNums,
  thirdFourNums,
  fourthFourNums,
  expiaryDate = "00/00",
  cardHolder = "Card Holder",
}: {
  containerStyle?: string;
  isZoom?: boolean;
  bgImage?: any;
  isExternalImg?: boolean;
  bgColor?: string;
  letterType?: Membership["letters_type"];
  textColor1?: string;
  textColor2?: string;
  shadowColor?: string;
  shadowWidth?: number;
  firstFourNums?: string;
  secondFourNums?: string;
  thirdFourNums?: string;
  fourthFourNums?: string;
  cardHolder?: string;
  expiaryDate?: string;
}) {
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  useEffect(() => {
    if (!isExternalImg) {
      if (bgImage) {
        setImgSrc(URL.createObjectURL(bgImage));
      } else {
        setImgSrc(null);
      }
    }
  }, [bgImage]);

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.card,
          {
            backgroundColor: bgColor,
          },
        ]}
      >
        {(imgSrc || bgImage) && (
          <Img
            source={isExternalImg ? bgImage : imgSrc}
            style={styles.cardImage}
          />
        )}

        <View style={[styles.cardNameWrapper, styles.cardNumberContainer]}>
          <View style={styles.cardNumberGroup}>
            {firstFourNums
              ?.split("")
              .map((letter: string, index: number) => (
                <CardLetter
                  key={`firstFourNums${String(index)}${letter}`}
                  letterType={letterType}
                  letter={letter}
                />
              ))}
          </View>
          <View style={styles.cardNumberGroup}>
            {secondFourNums
              ?.split("")
              .map((letter: string, index: number) => (
                <CardLetter
                  key={`secondFourNums${String(index)}${letter}`}
                  letterType={letterType}
                  letter={letter}
                />
              ))}
          </View>
          <View style={styles.cardNumberGroup}>
            {thirdFourNums
              ?.split("")
              .map((letter: string, index: number) => (
                <CardLetter
                  key={`thirdFourNums${String(index)}${letter}`}
                  letterType={letterType}
                  letter={letter}
                />
              ))}
          </View>
          <View style={styles.cardNumberGroup}>
            {fourthFourNums
              ?.split("")
              .map((letter: string, index: number) => (
                <CardLetter
                  key={`fourthFourNums${String(index)}${letter}`}
                  letterType={letterType}
                  letter={letter}
                />
              ))}
          </View>
        </View>

        <View style={styles.cardNameWrapper}>
          <View style={styles.cardExpiryLetters}>
            {`EXPIRES END ${expiaryDate}`
              .toLowerCase()
              ?.split("")
              .map((letter: string, index: number) => {
                return (
                  <CardLetter
                    key={`EXPIRESEND${String(index)}${letter}`}
                    letterType={letterType}
                    letter={letter}
                    customStyle={styles.expiryLetterSize}
                  />
                );
              })}
          </View>
        </View>

        <View style={styles.cardNameWrapper}>
          <View style={styles.cardNameLetters}>
            {cardHolder
              .toLowerCase()
              ?.split("")
              .map((letter: string, index: number) => (
                <CardLetter
                  key={`cardHolder${String(index)}${letter}`}
                  letterType={letterType}
                  letter={letter}
                  customStyle={styles.nameLetterSize}
                />
              ))}
          </View>
        </View>
      </View>
    </View>
  );
}
