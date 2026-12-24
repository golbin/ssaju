export const KOREA_TIMEZONE = "Asia/Seoul";
export const STANDARD_LONGITUDE = 135;
export const SEOUL_LONGITUDE = 126.9784;
export const DAY_IN_MS = 24 * 60 * 60 * 1000;
export const MIN_SUPPORTED_YEAR = 1900;
export const MAX_SUPPORTED_YEAR = 2099;
export const BASE_KST_OFFSET_MINUTES = 9 * 60;

export const KOREA_DST_PERIODS: Array<{
  start: { year: number; month: number; day: number; hour: number; minute: number };
  end: { year: number; month: number; day: number; hour: number; minute: number };
}> = [
  {
    start: { year: 1960, month: 5, day: 1, hour: 0, minute: 0 },
    end: { year: 1960, month: 9, day: 13, hour: 0, minute: 0 },
  },
  {
    start: { year: 1987, month: 5, day: 10, hour: 2, minute: 0 },
    end: { year: 1987, month: 10, day: 11, hour: 3, minute: 0 },
  },
  {
    start: { year: 1988, month: 5, day: 8, hour: 2, minute: 0 },
    end: { year: 1988, month: 10, day: 9, hour: 3, minute: 0 },
  },
];

export const HEAVENLY_STEMS_KO = ["갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"] as const;
export const HEAVENLY_STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;

export const EARTHLY_BRANCHES_KO = [
  "자",
  "축",
  "인",
  "묘",
  "진",
  "사",
  "오",
  "미",
  "신",
  "유",
  "술",
  "해",
] as const;
export const EARTHLY_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;

export const KO_TO_HANJA_STEM: Record<string, string> = Object.fromEntries(
  HEAVENLY_STEMS_KO.map((ko, i) => [ko, HEAVENLY_STEMS[i]]),
);
export const KO_TO_HANJA_BRANCH: Record<string, string> = Object.fromEntries(
  EARTHLY_BRANCHES_KO.map((ko, i) => [ko, EARTHLY_BRANCHES[i]]),
);
export const HANJA_TO_KO_BRANCH: Record<string, string> = Object.fromEntries(
  EARTHLY_BRANCHES.map((hz, i) => [hz, EARTHLY_BRANCHES_KO[i]]),
);

export const STEM_ELEMENT: Record<string, string> = {
  甲: "목",
  乙: "목",
  丙: "화",
  丁: "화",
  戊: "토",
  己: "토",
  庚: "금",
  辛: "금",
  壬: "수",
  癸: "수",
};

export const BRANCH_ELEMENT: Record<string, string> = {
  子: "수",
  丑: "토",
  寅: "목",
  卯: "목",
  辰: "토",
  巳: "화",
  午: "화",
  未: "토",
  申: "금",
  酉: "금",
  戌: "토",
  亥: "수",
};

export const STEM_YINYANG: Record<string, "양" | "음"> = {
  甲: "양",
  乙: "음",
  丙: "양",
  丁: "음",
  戊: "양",
  己: "음",
  庚: "양",
  辛: "음",
  壬: "양",
  癸: "음",
};

export const BRANCH_YINYANG: Record<string, "양" | "음"> = {
  子: "양",
  丑: "음",
  寅: "양",
  卯: "음",
  辰: "양",
  巳: "음",
  午: "양",
  未: "음",
  申: "양",
  酉: "음",
  戌: "양",
  亥: "음",
};

export const TEN_GODS: Record<string, Record<string, string>> = {
  甲: {
    甲: "비견",
    乙: "겁재",
    丙: "식신",
    丁: "상관",
    戊: "편재",
    己: "정재",
    庚: "편관",
    辛: "정관",
    壬: "편인",
    癸: "정인",
  },
  乙: {
    甲: "겁재",
    乙: "비견",
    丙: "상관",
    丁: "식신",
    戊: "정재",
    己: "편재",
    庚: "정관",
    辛: "편관",
    壬: "정인",
    癸: "편인",
  },
  丙: {
    甲: "편인",
    乙: "정인",
    丙: "비견",
    丁: "겁재",
    戊: "식신",
    己: "상관",
    庚: "편재",
    辛: "정재",
    壬: "편관",
    癸: "정관",
  },
  丁: {
    甲: "정인",
    乙: "편인",
    丙: "겁재",
    丁: "비견",
    戊: "상관",
    己: "식신",
    庚: "정재",
    辛: "편재",
    壬: "정관",
    癸: "편관",
  },
  戊: {
    甲: "편관",
    乙: "정관",
    丙: "편인",
    丁: "정인",
    戊: "비견",
    己: "겁재",
    庚: "식신",
    辛: "상관",
    壬: "편재",
    癸: "정재",
  },
  己: {
    甲: "정관",
    乙: "편관",
    丙: "정인",
    丁: "편인",
    戊: "겁재",
    己: "비견",
    庚: "상관",
    辛: "식신",
    壬: "정재",
    癸: "편재",
  },
  庚: {
    甲: "편재",
    乙: "정재",
    丙: "편관",
    丁: "정관",
    戊: "편인",
    己: "정인",
    庚: "비견",
    辛: "겁재",
    壬: "식신",
    癸: "상관",
  },
  辛: {
    甲: "정재",
    乙: "편재",
    丙: "정관",
    丁: "편관",
    戊: "정인",
    己: "편인",
    庚: "겁재",
    辛: "비견",
    壬: "상관",
    癸: "식신",
  },
  壬: {
    甲: "식신",
    乙: "상관",
    丙: "편재",
    丁: "정재",
    戊: "편관",
    己: "정관",
    庚: "편인",
    辛: "정인",
    壬: "비견",
    癸: "겁재",
  },
  癸: {
    甲: "상관",
    乙: "식신",
    丙: "정재",
    丁: "편재",
    戊: "정관",
    己: "편관",
    庚: "정인",
    辛: "편인",
    壬: "겁재",
    癸: "비견",
  },
};

export const BRANCH_HIDDEN_STEMS: Record<string, { 여기: string | null; 중기: string | null; 정기: string | null }> = {
  子: { 여기: null, 중기: null, 정기: "癸" },
  丑: { 여기: "癸", 중기: "辛", 정기: "己" },
  寅: { 여기: "戊", 중기: "丙", 정기: "甲" },
  卯: { 여기: null, 중기: null, 정기: "乙" },
  辰: { 여기: "乙", 중기: "癸", 정기: "戊" },
  巳: { 여기: "戊", 중기: "庚", 정기: "丙" },
  午: { 여기: null, 중기: "己", 정기: "丁" },
  未: { 여기: "丁", 중기: "乙", 정기: "己" },
  申: { 여기: "戊", 중기: "壬", 정기: "庚" },
  酉: { 여기: null, 중기: null, 정기: "辛" },
  戌: { 여기: "辛", 중기: "丁", 정기: "戊" },
  亥: { 여기: null, 중기: "甲", 정기: "壬" },
};

export const TWELVE_STAGES_GEO: Record<string, string[]> = {
  甲: ["장생", "목욕", "관대", "건록", "제왕", "쇠", "병", "사", "묘", "절", "태", "양"],
  乙: ["양", "태", "절", "묘", "사", "병", "쇠", "제왕", "건록", "관대", "목욕", "장생"],
  丙: ["태", "양", "장생", "목욕", "관대", "건록", "제왕", "쇠", "병", "사", "묘", "절"],
  丁: ["절", "묘", "사", "병", "쇠", "제왕", "건록", "관대", "목욕", "장생", "양", "태"],
  戊: ["태", "양", "장생", "목욕", "관대", "건록", "제왕", "쇠", "병", "사", "묘", "절"],
  己: ["절", "묘", "사", "병", "쇠", "제왕", "건록", "관대", "목욕", "장생", "양", "태"],
  庚: ["사", "병", "쇠", "제왕", "건록", "관대", "목욕", "장생", "양", "태", "절", "묘"],
  辛: ["장생", "목욕", "관대", "건록", "제왕", "쇠", "병", "사", "묘", "절", "태", "양"],
  壬: ["건록", "관대", "목욕", "장생", "양", "태", "절", "묘", "사", "병", "쇠", "제왕"],
  癸: ["관대", "목욕", "장생", "양", "태", "절", "묘", "사", "병", "쇠", "제왕", "건록"],
};

export const YONGSIN_RULES: Record<string, { strong: string[]; weak: string[] }> = {
  甲: { strong: ["庚", "丁", "癸"], weak: ["癸", "丙", "己"] },
  乙: { strong: ["辛", "丙", "戊"], weak: ["癸", "丙", "己"] },
  丙: { strong: ["壬", "己", "庚"], weak: ["甲", "庚", "壬"] },
  丁: { strong: ["癸", "庚", "甲"], weak: ["甲", "庚", "壬"] },
  戊: { strong: ["甲", "癸", "丙"], weak: ["丙", "癸", "甲"] },
  己: { strong: ["甲", "癸", "丙"], weak: ["丙", "癸", "甲"] },
  庚: { strong: ["丁", "甲", "壬"], weak: ["己", "丙", "癸"] },
  辛: { strong: ["壬", "甲", "己"], weak: ["戊", "壬", "丙"] },
  壬: { strong: ["戊", "丙", "甲"], weak: ["庚", "乙", "丁"] },
  癸: { strong: ["戊", "丙", "辛"], weak: ["庚", "甲", "丁"] },
};

export const ADVANCED_SINSAL = {
  천을귀인: {
    甲戊庚: ["丑", "未"],
    乙己: ["子", "申"],
    丙丁: ["亥", "酉"],
    壬癸: ["卯", "巳"],
    辛: ["寅", "午"],
  },
  월덕귀인: {
    寅午戌: "丙",
    申子辰: "壬",
    巳酉丑: "庚",
    亥卯未: "甲",
  },
  천덕귀인: {
    正月: "丁",
    二月: "申",
    三月: "壬",
    四月: "辛",
    五月: "亥",
    六月: "甲",
    七月: "癸",
    八月: "寅",
    九月: "丙",
    十月: "乙",
    十一月: "巳",
    十二月: "庚",
  },
  양인: {
    甲: "卯",
    乙: "寅",
    丙: "午",
    丁: "巳",
    戊: "午",
    己: "巳",
    庚: "酉",
    辛: "申",
    壬: "子",
    癸: "亥",
  },
  겁살: {
    申子辰: "巳",
    寅午戌: "亥",
    巳酉丑: "寅",
    亥卯未: "申",
  },
  화개: {
    申子辰: "辰",
    寅午戌: "戌",
    巳酉丑: "丑",
    亥卯未: "未",
  },
};

export const MONTH_BRANCHES: Record<number, string> = {
  1: "寅",
  2: "卯",
  3: "辰",
  4: "巳",
  5: "午",
  6: "未",
  7: "申",
  8: "酉",
  9: "戌",
  10: "亥",
  11: "子",
  12: "丑",
};

export const YEAR_STEM_TO_MONTH_START_STEM_INDEX: Record<number, number> = {
  0: 2,
  1: 4,
  2: 6,
  3: 8,
  4: 0,
  5: 2,
  6: 4,
  7: 6,
  8: 8,
  9: 0,
};

export const WOLUN_MONTH_NAMES = [
  "인월(1월)",
  "묘월(2월)",
  "진월(3월)",
  "사월(4월)",
  "오월(5월)",
  "미월(6월)",
  "신월(7월)",
  "유월(8월)",
  "술월(9월)",
  "해월(10월)",
  "자월(11월)",
  "축월(12월)",
] as const;

export const MONTH_LABELS = [
  "正月",
  "二月",
  "三月",
  "四月",
  "五月",
  "六月",
  "七月",
  "八月",
  "九月",
  "十月",
  "十一月",
  "十二月",
];

export const BRANCH_TO_MONTH_INDEX: Record<string, number> = {
  寅: 1,
  卯: 2,
  辰: 3,
  巳: 4,
  午: 5,
  未: 6,
  申: 7,
  酉: 8,
  戌: 9,
  亥: 10,
  子: 11,
  丑: 12,
};

export const MAJOR_SOLAR_TERM_DEGREES = [315, 345, 15, 45, 75, 105, 135, 165, 195, 225, 255, 285] as const;

export const MAJOR_SOLAR_TERM_APPROX_DAY_OF_YEAR: Record<number, number> = {
  315: 35.85,
  345: 65.5,
  15: 95.0,
  45: 125.5,
  75: 156.0,
  105: 187.0,
  135: 219.0,
  165: 251.0,
  195: 283.0,
  225: 315.0,
  255: 340.0,
  285: 5.0,
};

export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

// Korean lunar calendar (new moons at UTC+9). 1900-2050 equals the KASI data, 2051-2099 is computed by the same rule.
export const LUNAR_DATA = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2, 0x04ae0,
  0x0a5b6, 0x0a4d0, 0x0d250, 0x0da95, 0x0b550, 0x056a0, 0x0ada2, 0x095d0, 0x04bb7, 0x049b0, 0x0a4b0,
  0x0b4b5, 0x06a90, 0x0ad40, 0x0bb54, 0x02b60, 0x095b0, 0x05372, 0x04970, 0x06566, 0x0e4a0, 0x0ea50,
  0x16a95, 0x05b50, 0x02b60, 0x18ae3, 0x092e0, 0x1c8d7, 0x0c950, 0x0d4a0, 0x1d8a6, 0x0b690, 0x056d0,
  0x125b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0d557, 0x0b4a0, 0x0b550, 0x15555, 0x04db0, 0x025b0,
  0x18573, 0x052b0, 0x0a9b8, 0x06950, 0x06aa0, 0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05270,
  0x07263, 0x0d950, 0x06b57, 0x056a0, 0x09ad0, 0x04dd5, 0x04ae0, 0x0a4e0, 0x0d4d4, 0x0d250, 0x0d598,
  0x0b540, 0x0d6a0, 0x195a6, 0x095b0, 0x049b0, 0x0a9b4, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0b756,
  0x02b60, 0x095b0, 0x04b75, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06d98, 0x05ad0, 0x02b60, 0x096e5,
  0x092e0, 0x0c960, 0x0e954, 0x0d4a0, 0x0da50, 0x07552, 0x056c0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x1b4a3, 0x0b550, 0x055d9, 0x04ba0, 0x0a5b0, 0x05575, 0x052b0, 0x0a950, 0x0b954,
  0x06aa0, 0x0ad50, 0x06b52, 0x04b60, 0x0a6e6, 0x0a570, 0x05270, 0x06a65, 0x0d930, 0x05aa0, 0x0b6a3,
  0x096d0, 0x04afb, 0x04ae0, 0x0a4d0, 0x1d0d6, 0x0d250, 0x0d520, 0x0dd45, 0x0b6a0, 0x096d0, 0x055b2,
  0x049b0, 0x0a577, 0x0a4b0, 0x0b250, 0x1b255, 0x06d40, 0x0ada0, 0x18b63, 0x09570, 0x14978, 0x04970,
  0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1aac4, 0x0ab60, 0x09370, 0x052e3, 0x0c960, 0x0d557, 0x0d4a0,
  0x0da50, 0x05d55, 0x056a0, 0x0aad0, 0x095d4, 0x092d0, 0x0c9b8, 0x0a950, 0x0b4a0, 0x1b4a6, 0x0ad50,
  0x055a0, 0x0aba4, 0x0a5b0, 0x052b0, 0x0b2b3, 0x0a930, 0x07557, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60,
  0x0a570, 0x054f4, 0x05260, 0x0e968, 0x0d530, 0x05aa0, 0x1aaa6, 0x096d0, 0x04ae0, 0x0aae4, 0x0a4d0,
  0x0d260, 0x0f253, 0x0d520,
];
