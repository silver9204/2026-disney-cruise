import { ShipDocuments } from "./ShipGuide";
import { useEffect, useState } from "react";
import { flightPayments } from "./flightPayments";
import { airportTransfer } from "./airportTransfer";
import { hotelBooking as hotel } from "./hotelBooking";

export const pat =
  "https://drive.google.com/file/d/1iXwxeW9ivI7cunjSbab4ClBKnDg6Du0B/view?usp=drivesdk";
const map = (place: string) =>
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(place);
const links = {
  boarding: ["승선·짐 안내", "#/check-in"],
  flights: ["항공·좌석", "#/flights"],
  tickets: ["가족 항공권", "#/flight-documents"],
  hotel: ["호텔 예약 원문", hotel.confirmationUrl],
  stay: ["숙소·픽업 안내", "#/hotels"],
  hotelMap: ["호텔 길찾기", map(hotel.address)],
  port: [
    "항구 길찾기",
    map("Marina Bay Cruise Centre Singapore, 61 Marina Coastal Drive"),
  ],
  pat: ["승선 서류 열기", pat],
  room: ["객실 15150", "#/stateroom"],
  deck: [
    "데크 지도",
    (process.env.NEXT_PUBLIC_BASE_PATH ?? "") +
      "/docs/disney-adventure-deck-plan-v2.pdf",
  ],
  booked: ["예약 액티비티", "#/booked-activities"],
  ship: ["선내 찾기", "#/ship"],
  food: ["식당", "#/restaurants"],
  sg: [
    "항공 입국 접수증",
    "https://drive.google.com/file/d/1oG6oqWtQwQGBbIs76MBxAetNON-_zVbq/view?usp=drivesdk",
  ],
  sgReturn: ["귀항용 SG 신고", "https://eservices.ica.gov.sg/sgarrivalcard/"],
  prep: ["체크리스트", "#/checklist"],
  chat: ["숙소 메시지", hotel.propertyMessageUrl],
  portMap: [
    "터미널 안내도",
    "https://cdn1.parksmedia.wdprapps.disney.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-cruise-line/maps/marina-bay-cruise-center-singapore/DCL-MBCC-Map-V7.pdf",
  ],
  voyage: ["항해 일정", "#/voyage"],
  shows: ["공연·체험", "#/activities"],
  play: ["놀이·시설", "#/attractions"],
  pixie: ["Pixie Dust", "#/pixie-dust"],
  plan: ["선내 일정 아이디어", "#/plan"],
  expenses: ["여행 경비", "#/expenses"],
  checkin: ["온라인 체크인", "#/check-in"],
  overview: ["여행 소개·출처", "#/overview"],
};
type Key = keyof typeof links;
type EventRow = [string, string, string, Key[], string?];
type Day = [string, string, Key[], EventRow[]];
const trip: Day[] = [
  [
    "12/30 수",
    "인천 → 싱가포르",
    ["tickets", "flights", "sg", "hotel"],
    [
      [
        airportTransfer.departureTime,
        "콜밴 출발",
        "집 → 인천공항 T2",
        ["tickets", "flights"],
      ],
      [
        "11:00",
        "프레스티지 라운지",
        "11:00–12:00 입장 · 4명 예약 완료 · 서편 가든 218번 게이트 근처",
        ["flights"],
      ],
      [
        "12:35",
        "신라 면세품 2건 수령",
        "12:35부터 · T2 서편인도장 2층 · 225번 게이트 근처 한국전통문화센터 서관 맞은편 에스컬레이터로 내려가세요.",
        [],
        "duty-free-pickup",
      ],
      [
        "14:35",
        "KE643 출발",
        "인천 T2 · 좌석 47D / E / F / G",
        ["tickets", "sg"],
      ],
      [
        "20:25",
        "창이공항 T4 도착",
        "eSIM 1일권 1개 개통 · 입국 및 짐 수령 후 Grab으로 호텔 이동",
        ["stay", "hotelMap", "sg"],
        "esim-arrival",
      ],
      [
        "도착 후",
        "두짓타니 체크인",
        "아동 2명 조식 추가 요금 S$41.97 현장 결제",
        ["hotel", "chat"],
      ],
    ],
  ],
  [
    "12/31 목",
    "싱가포르 · 승선",
    ["pat", "port", "plan", "food", "room", "deck"],
    [
      [
        "오전",
        "조식 · 체크아웃",
        "체크아웃 안내가 11시와 12시로 달라 프런트에서 확인하세요.",
        ["chat", "stay"],
      ],
      [
        "오전",
        "가족 4명 건강 설문",
        "오늘 Navigator 앱에서 터미널 도착 전 제출하세요. 온라인 체크인과 별도입니다.",
        ["boarding", "pat"],
        "health-survey",
      ],
      [
        "11:50",
        "항구로 이동",
        "11:50–12:00 픽업 계획 · 여권·약·귀중품은 직접 휴대 · 건강 설문 제출 확인",
        ["port", "portMap"],
      ],
      [
        "12:30",
        "항구 도착 · 그룹 14",
        "12:30–12:45에 맞춰 도착 · Port Arrival Form으로 객실 15150호 확인 후 디즈니 수하물 태그 부착 확인",
        ["pat", "portMap", "plan", "food"],
      ],
      [
        "16:00",
        "최종 승선",
        "17:00 출항 예정 · 일부 캐릭터 만남과 피트니스 수업은 선내에서만 예약 가능하니 승선 후 Navigator를 확인하세요.",
        ["room", "deck"],
      ],
      [
        "22:00",
        "코냑 테이스팅",
        "22:00–23:00 · 성인 1명 · 장소는 Navigator에서 확인",
        ["booked"],
      ],
    ],
  ],
  [
    "1/1 금",
    "새해 첫날 · 해상",
    ["booked", "shows", "food", "deck"],
    [
      [
        "낮",
        "선내 자유 시간",
        "새해 행사와 공연 시간은 Navigator에서 확인하세요.",
        ["shows", "play"],
      ],
      [
        "21:15",
        "위스키 아틀리에",
        "21:15–22:15 · 성인 1명 · 장소는 Navigator에서 확인",
        ["booked"],
      ],
    ],
  ],
  [
    "1/2 토",
    "말레이시아 · 랑카위",
    ["booked", "voyage", "room", "deck"],
    [
      [
        "07:00",
        "하선 가능",
        "eSIM 1일권 1개 개통 · 투어 집합 시각과 장소는 선내에서 확인하세요.",
        ["booked"],
        "esim-langkawi",
      ],
      [
        "09:00",
        "LAN11 · 랑카위 케이블카",
        "09:00–13:45 · 가족 4명 · 편한 신발과 모자 준비",
        ["booked"],
      ],
      ["18:00", "최종 승선", "마감 전에 배로 돌아오세요.", ["voyage"]],
    ],
  ],
  [
    "1/3 일",
    "해상 · 자유 일정",
    ["shows", "play", "food", "deck"],
    [
      [
        "종일",
        "선내 자유 시간",
        "추가 예약 없는 날 · Navigator에서 공연과 시설 운영 시간을 확인하세요.",
        ["ship", "plan"],
      ],
      [
        "저녁",
        "하선 준비",
        "귀항용 SG 입국카드 4명 별도 제출 확인 · 짐과 하선 안내 확인 · Navigator → My Charges 결제내역 점검",
        ["sgReturn", "prep"],
      ],
      [
        "21:00",
        "위탁 짐 준비 · 22시 마감",
        "권장 준비 시각 · 22시 전에 태그를 달아 객실 문 밖에 두세요. 여권과 필수품은 따로 보관하고 선내 안내를 우선하세요.",
        ["plan"],
        "last-night-bags",
      ],
    ],
  ],
  [
    "1/4 월",
    "싱가포르 · 하선",
    ["tickets", "flights", "voyage", "prep"],
    [
      [
        "하선 전",
        "선내 결제내역 저장",
        "Navigator → My Charges에서 최종 내역을 휴대폰에 저장하거나 본인에게 이메일로 보내세요. 하선 후 앱과 웹에서 조회할 수 없습니다.",
        ["prep"],
        "save-folio",
      ],
      [
        "07:00",
        "하선 시작 예정",
        "내리기 전 My Charges 저장 확인 · 실제 하선 순서는 선내 안내 확인 · 하선 후 eSIM 1일권 1개 개통",
        ["voyage"],
        "esim-return",
      ],
      [
        "22:30",
        "KE644 출발",
        "창이공항 T4 · 좌석 30D / E / F / G",
        ["tickets", "flights"],
      ],
    ],
  ],
  [
    "1/5 화",
    "인천 · 귀가",
    ["flights", "tickets", "prep"],
    [
      ["05:45", "인천공항 T2 도착", "KE644 · 한국 현지 시각", ["flights"]],
      [
        "도착 후",
        "콜밴 탑승",
        "입국 및 짐 수령 후 귀가 · 픽업 시각 별도 확인",
        ["prep"],
      ],
    ],
  ],
];
function Actions({ items }: { items: Key[] }) {
  return (
    <div className="trip-actions">
      {items.map((key) => {
        const [label, url] = links[key],
          external = !url.startsWith("#");
        return (
          <a
            key={key}
            href={url}
            target={external ? "_blank" : undefined}
            rel="noreferrer"
          >
            {label}
            <span>{external ? "↗" : "→"}</span>
          </a>
        );
      })}
    </div>
  );
}
export function Tickets() {
  return (
    <div className="trip-actions">
      {flightPayments.map((t) => (
        <a href={t.ticketUrl} key={t.label} target="_blank" rel="noreferrer">
          {t.label} · e-ticket ↗
        </a>
      ))}
    </div>
  );
}
export function Wallet() {
  return (
    <section className="trip-panel">
      <small>TRAVEL WALLET</small>
      <h1>바로 꺼내는 문서</h1>
      <Actions items={["pat", "hotel", "chat", "deck", "sg", "sgReturn"]} />
      <ShipDocuments />
      <Actions items={["portMap"]} />
      <h2>가족 항공권</h2>
      <Tickets />
      <p>
        로그인이나 인터넷 연결이 필요할 수 있어요. 출발 전에 필수 서류를
        휴대폰에 저장해 두세요.
      </p>
    </section>
  );
}
export function ShipLinks() {
  return (
    <>
      <Actions
        items={[
          "room",
          "deck",
          "booked",
          "plan",
          "shows",
          "play",
          "food",
          "pixie",
        ]}
      />
      <ShipDocuments compact />
    </>
  );
}
export function More() {
  return (
    <section className="trip-panel">
      <small>TRIP GUIDE</small>
      <h1>여행 자료</h1>
      <Actions
        items={[
          "prep",
          "flights",
          "stay",
          "voyage",
          "expenses",
          "checkin",
          "overview",
          "pixie",
        ]}
      />
    </section>
  );
}

const tabs = [
  ["home", "홈", "M3 10 12 3l9 7v11h-6v-7H9v7H3Z"],
  ["schedule", "일정", "M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M8 15h3"],
  [
    "ship",
    "선내",
    "M12 2v3M6 11V5h12v6M5 18l-3-5 10-4 10 4-3 5M3 21q3-3 6 0 3-3 6 0 3-3 6 0",
  ],
  ["documents", "문서", "M5 3h10l4 4v14H5zM9 11h6m-6 5h6"],
  ["more", "더보기", "M4 6h16M4 12h16M4 18h16"],
];
export function Navigation({ page }: { page: string }) {
  const group = [
    "stateroom",
    "booked-activities",
    "plan",
    "activities",
    "attractions",
    "restaurants",
    "pixie-dust",
  ].includes(page)
    ? "ship"
    : page === "flight-documents"
      ? "documents"
      : tabs.some(([id]) => id === page)
        ? page
        : "more";
  return (
    <>
      <header className="trip-head">
        <a href="#/home">✦ Disney Adventure</a>
        <a href={page === group ? "#/checklist" : "#/" + group}>
          {page === group
            ? "준비 목록"
            : "← " + tabs.find(([id]) => id === group)?.[1]}
        </a>
      </header>
      <nav className="trip-tabs" aria-label="주요 메뉴">
        {tabs.map(([id, label, path]) => (
          <a
            key={id}
            href={"#/" + id}
            aria-current={group === id ? "page" : undefined}
            onClick={() => {
              if (page === id) window.scrollTo({ top: 0, behavior: "instant" });
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="23"
              height="23"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
              strokeLinecap="round"
              aria-hidden
            >
              <path d={path} />
            </svg>
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}

const start = Date.parse("2026-12-30T00:00:00+09:00");
function localDay(now: number) {
  const korea =
    now < Date.parse("2026-12-30T14:35:00+09:00") ||
    now >= Date.parse("2027-01-04T22:30:00+08:00");
  return Math.floor((now - start - (korea ? 0 : 3600000)) / 86400000);
}
function eventTime(day: number, index: number, row: EventRow) {
  const [time] = row;
  if (time === "도착 후") return Infinity;
  const clock = time.includes(":") ? time : time === "저녁" ? "18:00" : "00:00";
  const [hh, mm] = clock.split(":").map(Number);
  return (
    start +
    day * 86400000 +
    ((hh + (day === 6 || (day === 0 && index < 4) ? 0 : 1)) * 3600 + mm * 60) *
      1000
  );
}
export function Agenda({
  home,
  checked,
  toggle,
}: {
  home: boolean;
  checked: Record<string, boolean>;
  toggle: (id: string) => void;
}) {
  const [now, setNow] = useState(0);
  const [selected, select] = useState<number | null>(null);
  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const tick = setTimeout(() => {
        refresh();
        try {
          const value = sessionStorage.getItem("preview-day");
          if (value !== null && trip[Number(value)]) select(Number(value));
        } catch {
          /* Optional preference */
        }
      }, 0),
      timer = setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => {
      clearTimeout(tick);
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  const today = localDay(now);
  const day = home
    ? Math.min(6, Math.max(0, today))
    : (selected ?? Math.min(6, Math.max(0, today)));
  const [date, title, shortcuts, rows] = trip[day];
  const before = today < 0;
  const current = rows.reduce(
    (last, row, i) => (eventTime(day, i, row) <= now ? i : last),
    -1,
  );
  const focus = Math.max(0, current);
  const task = rows[focus][4];
  const taskText = (id: string) => {
    const label =
      id === "last-night-bags"
        ? "짐 준비"
        : id.startsWith("esim-")
          ? "eSIM 개통"
          : id === "save-folio"
            ? "저장"
            : id === "health-survey"
              ? "제출"
              : "수령";
    return checked[id] ? "✓ " + label + " 완료" : "○ " + label + " 완료 표시";
  };
  const status = before
    ? "출국일 미리보기"
    : today > 6
      ? "여행 기록"
      : current < 0
        ? "첫 일정"
        : "현재 일정";
  return (
    <section className="trip-panel">
      {!home && (
        <>
          <small>ITINERARY</small>
          <h1>날짜별 일정</h1>
          <div className="trip-days">
            {trip.map(([name], i) => (
              <button
                key={name}
                aria-pressed={day === i}
                onClick={() => {
                  select(i);
                  try {
                    sessionStorage.setItem("preview-day", String(i));
                  } catch {
                    /* Session only */
                  }
                }}
              >
                {name.split(" ")[0]}
                <br />
                {name.split(" ")[1]}
              </button>
            ))}
          </div>
        </>
      )}
      <div className="trip-title">
        <div>
          <small>
            DAY 0{day + 1} / {date}
          </small>
          <h1>{title}</h1>
        </div>
        <span>
          {day === 0
            ? "한국 → 싱가포르"
            : day === 6
              ? "한국"
              : day === 3
                ? "말레이시아"
                : "싱가포르"}{" "}
          시간
        </span>
      </div>
      {home && (
        <article
          className="trip-banner"
          style={{
            backgroundImage:
              "linear-gradient(90deg,#051e3bf7,#05264ed9 50%,#05264e55),url(" +
              (process.env.NEXT_PUBLIC_BASE_PATH ?? "") +
              "/images/disney-adventure-ship.jpg)",
          }}
        >
          <small>{status}</small>
          <h2>
            {rows[focus][0]} {rows[focus][1]}
          </h2>
          <p>{rows[focus][2]}</p>
          {task && (
            <button aria-pressed={!!checked[task]} onClick={() => toggle(task)}>
              {taskText(task)}
            </button>
          )}
          {rows[focus + 1] && (
            <div>
              다음 {rows[focus + 1][0]} · {rows[focus + 1][1]}
            </div>
          )}
        </article>
      )}
      <Actions
        items={
          home && !before
            ? [...new Set([...rows[focus][3], ...shortcuts])]
            : shortcuts
        }
      />
      <div className="trip-title">
        <h2>{home && today === day ? "오늘의 일정" : date + "요일 일정"}</h2>
        <a href={home ? "#/schedule" : "#/voyage"}>
          {home ? "전체 일정" : "항해 일정"} →
        </a>
      </div>
      {rows.map(([time, name, note, buttons, id], i) => (
        <article
          key={name}
          className={
            "trip-row" + (today === day && current === i ? " is-now" : "")
          }
        >
          <b>{time}</b>
          <div>
            <h3>{name}</h3>
            <p>{note}</p>
            {!!buttons.length && <Actions items={buttons} />}
            {id && (
              <button aria-pressed={!!checked[id]} onClick={() => toggle(id)}>
                {taskText(id)}
              </button>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
