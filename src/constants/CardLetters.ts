import ZeroGold from "../assets/images/gold-numbers/0.png";
import OneGold from "../assets/images/gold-numbers/1.png";
import TwoGold from "../assets/images/gold-numbers/2.png";
import ThreeGold from "../assets/images/gold-numbers/3.png";
import FourGold from "../assets/images/gold-numbers/4.png";
import FiveGold from "../assets/images/gold-numbers/5.png";
import SixGold from "../assets/images/gold-numbers/6.png";
import SevenGold from "../assets/images/gold-numbers/7.png";
import EightGold from "../assets/images/gold-numbers/8.png";
import NineGold from "../assets/images/gold-numbers/9.png";

import ZeroSilver from "../assets/images/silver-numbers/0.png";
import OneSilver from "../assets/images/silver-numbers/1.png";
import TwoSilver from "../assets/images/silver-numbers/2.png";
import ThreeSilver from "../assets/images/silver-numbers/3.png";
import FourSilver from "../assets/images/silver-numbers/4.png";
import FiveSilver from "../assets/images/silver-numbers/5.png";
import SixSilver from "../assets/images/silver-numbers/6.png";
import SevenSilver from "../assets/images/silver-numbers/7.png";
import EightSilver from "../assets/images/silver-numbers/8.png";
import NineSilver from "../assets/images/silver-numbers/9.png";

const CARD_LETTERS: Record<string, Record<string, string>> = {
  gold: {
    "0": ZeroGold,
    "1": OneGold,
    "2": TwoGold,
    "3": ThreeGold,
    "4": FourGold,
    "5": FiveGold,
    "6": SixGold,
    "7": SevenGold,
    "8": EightGold,
    "9": NineGold,
  },
  silver: {
    "0": ZeroSilver,
    "1": OneSilver,
    "2": TwoSilver,
    "3": ThreeSilver,
    "4": FourSilver,
    "5": FiveSilver,
    "6": SixSilver,
    "7": SevenSilver,
    "8": EightSilver,
    "9": NineSilver,
  },
};

export default CARD_LETTERS;
