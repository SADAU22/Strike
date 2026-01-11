import ArrowSwap from "../components/icons/ArrowSwap";
import CardSlash from "../components/icons/CardSlash";
import Cloud from "../components/icons/Cloud";
import DollarCircle from "../components/icons/DollarCircle";
import Import from "../components/icons/Import";
import Integrate from "../components/icons/Integrate";
import MagicPen from "../components/icons/MagicPen";
import Microphone from "../components/icons/Microphone";
import Note from "../components/icons/Note";
import Organization from "../components/icons/Organization";
import Search from "../components/icons/Search";
import Slack from "../components/icons/Slack";
import SMSNotification from "../components/icons/SMSNotification";
import TwoUsers from "../components/icons/TwoUsers";
import Lock from "../components/icons/Lock";

const navigationLinks = [
  { id: 1, link: "Home", href: "#" },
  { id: 2, link: "Features", href: "#features" },
  { id: 3, link: "Testimonials", href: "#testimonials" },
  { id: 4, link: "FAQs", href: "#questions" },
];

const reviews = [
  { id: 1, src: new URL("../assets/headshots/5391196035918531810.webp", import.meta.url), alt: "Sultan" },
  { id: 2, src: new URL("../assets/headshots/5391196035918531812.webp", import.meta.url), alt: "Aruzhan" },
  { id: 3, src: new URL("../assets/headshots/5391196035918531815 (2).webp", import.meta.url), alt: "Alua" },
  { id: 4, src: new URL("../assets/headshots/5391196035918531817.webp", import.meta.url), alt: "Nurdos" },
  { id: 5, src: new URL("../assets/headshots/5411594489169645058.webp", import.meta.url), alt: "Rakhymzhan" },
];

const logos = [
  { id: 1, src: new URL("../assets/logos/загрузка.webp", import.meta.url), alt: "BI group Logo" },
  { id: 2, src: new URL("../assets/logos/загрузка (2).webp", import.meta.url), alt: "NIS Logo" },
  { id: 3, src: new URL("../assets/logos/загрузка (1).webp", import.meta.url), alt: "RFMSH Logo" },
  { id: 4, src: new URL("../assets/logos/загрузка (3).webp", import.meta.url), alt: "BIL Logo" },
  { id: 5, src: new URL("../assets/logos/dodo-pizza-logo_still_2x.webp", import.meta.url), alt: "DoDo Logo" },
  { id: 6, src: new URL("../assets/logos/загрузка (5).webp", import.meta.url), alt: "125 high school Logo" },
  { id: 7, src: new URL("../assets/logos/2024-05-15_191040.webp", import.meta.url), alt: "Joo High School Logo" },
  { id: 8, src: new URL("../assets/logos/загрузка (6).webp", import.meta.url), alt: "Logo" },
];

// Остальная часть кода (frequentlyAskedQuestions, testimonials, footerCols, features)
// оставлена без изменений, так как в ней синтаксических ошибок нет

export {
  navigationLinks,
  reviews,
  logos,
  frequentlyAskedQuestions,
  testimonials,
  footerCols,
  features,
};
