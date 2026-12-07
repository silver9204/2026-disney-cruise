// Public prices researched 2026-12-07; these are estimates, not payment records.
export const activityFees = {
  cognac: { unit: "US$60 / 성인 1명", calculation: "성인 2명 × US$60", total: 120, basis: "다른 항차 예약 사례 · 예상", source: "https://ameblo.jp/ryohta-p07171205/entry-12973734569.html", sourceLabel: "테이스팅 요금 참고" },
  whisky: { unit: "US$100 / 성인 1명", calculation: "성인 2명 × US$100", total: 200, basis: "다른 항차 예약 사례 · 예상", source: "https://ameblo.jp/ryohta-p07171205/entry-12973734569.html", sourceLabel: "테이스팅 요금 참고" },
  langkawi: { unit: "10세 이상 US$139 · 3–9세 US$119", calculation: "성인 2명 + 10세 1명 × US$139 · 8세 1명 × US$119", total: 536, basis: "디즈니 공식 공개 요금 · 예상", source: "https://disneycruise.disney.go.com/port-adventures/langkawi-malaysia-cable-car-adventure-to-the-peak-of-langkawi/", sourceLabel: "LAN11 공식 요금" },
};

export const activityEstimatedTotal = Object.values(activityFees).reduce((sum, fee) => sum + fee.total, 0);
