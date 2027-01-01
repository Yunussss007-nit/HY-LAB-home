import artStudioImg from '../assets/images/art_studio_editor_1798703585373.jpg';
import quickDocsImg from '../assets/images/quick_docs_tools_1798703584766.jpg';
import typographicPortraitImg from '../assets/images/typographic_portrait_1798703585490.jpg';
import videoCutImg from '../assets/images/videocut_tile_1798702445251.jpg';
import darkWarsArImg from '../assets/images/dark_wars_ar_1798703585920.jpg';
import boardTwentyImg from '../assets/images/board_twenty_games_1798703587551.jpg';

export type AppCategory = 'all' | 'creative' | 'tools' | 'games';

export interface LabApp {
  id: string;
  index: string;
  name: string;
  category: Exclude<AppCategory, 'all'>;
  categoryLabel: string;
  description: string;
  url: string;
  domain: string;
  image: string;
  imageAlt: string;
  fallbackTone: string;
  iconKey: 'image' | 'file' | 'type' | 'film' | 'crosshair' | 'dices';
}

export const CATEGORY_TABS: { id: AppCategory; label: string }[] = [
  { id: 'all', label: 'All Apps' },
  { id: 'creative', label: 'Creative' },
  { id: 'tools', label: 'Tools' },
  { id: 'games', label: 'Games' },
];

export const HY_LAB_APPS: LabApp[] = [
  {
    id: 'art-studio',
    index: '01',
    name: 'Art Studio',
    category: 'creative',
    categoryLabel: 'Photo Editor',
    description:
      'A focused browser photo editor for quick adjustments, color tuning, filters, and clean visual finishing.',
    url: 'https://art-studio.hasanyunus779.workers.dev/',
    domain: 'art-studio.hasanyunus779.workers.dev',
    image: artStudioImg,
    imageAlt: 'Overhead view of printed photo contact sheets, loupe magnifier, and amber and cobalt color filters on stone',
    fallbackTone: 'from-[#E8ECF2] to-[#D8E1EC]',
    iconKey: 'image',
  },
  {
    id: 'quickdocs',
    index: '02',
    name: 'Quick Docs',
    category: 'tools',
    categoryLabel: 'PDF & Utility Tools',
    description:
      'Everyday document utilities in one place: PDF tools, KB image compressor, and ready-to-use passport photo maker.',
    url: 'https://quickdocs-hy.netlify.app/',
    domain: 'quickdocs-hy.netlify.app',
    image: quickDocsImg,
    imageAlt: 'Crisp stacked paper documents, passport photo frame outline, steel clamp, and metal ruler on concrete',
    fallbackTone: 'from-[#EFECE6] to-[#E3DFD6]',
    iconKey: 'file',
  },
  {
    id: '22k-words',
    index: '03',
    name: '22,000 Words',
    category: 'creative',
    categoryLabel: 'Typographic Portraits',
    description:
      'Turn photos and expressions into striking typographic portraits layered with crisp graphic texture and character.',
    url: 'https://22k-phrases.netlify.app/',
    domain: '22k-phrases.netlify.app',
    image: typographicPortraitImg,
    imageAlt: 'Fine-art monochrome portrait print formed from intricate stippled ink textures on pale limestone',
    fallbackTone: 'from-[#F1EBE2] to-[#E6DCCE]',
    iconKey: 'type',
  },
  {
    id: 'videocut',
    index: '04',
    name: 'Video Cut',
    category: 'creative',
    categoryLabel: 'Video Editor',
    description:
      'A sleek browser video editor built to trim, cut, and shape raw clips into crisp final edits fast.',
    url: 'https://hy-lab.hasanyunus779.workers.dev/',
    domain: 'hy-lab.hasanyunus779.workers.dev',
    image: videoCutImg,
    imageAlt: 'Brushed aluminum editing dial, matte black cinema lens, and glass prism on dark slate',
    fallbackTone: 'from-[#2A2D32] to-[#1A1C20]',
    iconKey: 'film',
  },
  {
    id: 'dark-wars-ar',
    index: '05',
    name: 'Dark-Wars AR',
    category: 'games',
    categoryLabel: 'AR Shooter Game',
    description:
      'An augmented-reality shooter game bringing fast-paced action and tactical aiming straight into your space.',
    url: 'https://coruscating-biscotti-5d5103.netlify.app/',
    domain: 'coruscating-biscotti-5d5103.netlify.app',
    image: darkWarsArImg,
    imageAlt: 'Dark smoked-glass AR visor on obsidian slate with cobalt and amber targeting reticles',
    fallbackTone: 'from-[#1D2229] to-[#12151A]',
    iconKey: 'crosshair',
  },
  {
    id: 'board-20',
    index: '06',
    name: 'Board 20',
    category: 'games',
    categoryLabel: '20 Board Games',
    description:
      'Twenty classic tabletop favorites in one app — including Ludo, Chess, Carrom, Checkers, and more.',
    url: 'https://board-20.hasanyunus779.workers.dev/',
    domain: 'board-20.hasanyunus779.workers.dev',
    image: boardTwentyImg,
    imageAlt: 'Walnut and travertine game board with chess knight, carrom striker, wooden checkers, and ivory dice',
    fallbackTone: 'from-[#EAE8E3] to-[#DBD7CF]',
    iconKey: 'dices',
  },
];
