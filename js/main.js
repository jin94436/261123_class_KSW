const $ = (id) => document.getElementById(id);

// 태그를 만들고 클래스와 글자를 넣어주는 도우미 함수
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

// ---------- 날짜 ----------
const [year, month, day] = WEDDING.date.split("-").map(Number);
const [hour, minute] = WEDDING.time.split(":").map(Number);
const weekdayIndex = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
const weekday = "일월화수목금토"[weekdayIndex];

function formatTime() {
  const period = hour < 12 ? "오전" : "오후";
  const minuteText = minute ? ` ${minute}분` : "";
  return `${weekday}요일 ${period} ${hour % 12 || 12}시${minuteText}`;
}

// ---------- 글자 채우기 ----------
function fillTexts() {
  const data = {
    ...WEDDING,
    venue: { ...WEDDING.venue, fullName: `${WEDDING.venue.name} ${WEDDING.venue.hall}` },
    dateText: `${year}년 ${month}월 ${day}일`,
    monthText: `${year}년 ${month}월`,
    timeText: formatTime(),
  };

  document.querySelectorAll("[data-bind]").forEach((element) => {
    const value = element.dataset.bind.split(".").reduce((object, key) => object?.[key], data);
    element.textContent = value ?? "";
  });

  document.title = `${WEDDING.groom.name} ♥ ${WEDDING.bride.name} 결혼합니다`;
}

// ---------- 달력과 디데이 ----------
function renderCalendar() {
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cellCount = Math.ceil((firstWeekday + lastDay) / 7) * 7;
  let row;

  for (let i = 0; i < cellCount; i++) {
    if (i % 7 === 0) {
      row = createElement("tr");
      $("calendar-body").append(row);
    }
    const date = i - firstWeekday + 1;
    const cell = createElement("td");
    if (date >= 1 && date <= lastDay) {
      cell.append(createElement("span", "", date));
      if (date === day) cell.className = "wedding-day";
    }
    row.append(cell);
  }
}

function renderDday() {
  // 어느 나라에서 보더라도 한국 날짜를 기준으로 계산합니다.
  const DAY = 24 * 60 * 60 * 1000;
  const koreaToday = Math.floor((Date.now() + 9 * 60 * 60 * 1000) / DAY);
  const diff = Date.UTC(year, month - 1, day) / DAY - koreaToday;

  if (diff > 0) $("dday").textContent = `결혼식까지 ${diff}일 남았습니다`;
  else if (diff === 0) $("dday").textContent = "오늘, 저희 결혼합니다";
  else $("dday").textContent = `결혼한 지 ${-diff}일이 지났습니다`;
}

// ---------- 사진 ----------
function renderGallery() {
  if (WEDDING.photos.length === 0) return;
  $("gallery-section").hidden = false;

  WEDDING.photos.forEach((src, index) => {
    const button = createElement("button");
    const image = createElement("img");
    button.type = "button";
    image.src = src;
    image.alt = `웨딩 사진 ${index + 1}`;
    image.loading = "lazy";
    button.append(image);
    button.addEventListener("click", () => {
      $("lightbox-image").src = src;
      $("lightbox-image").alt = image.alt;
      $("lightbox").showModal();
    });
    $("gallery").append(button);
  });

  $("lightbox-close").addEventListener("click", () => $("lightbox").close());
  $("lightbox").addEventListener("click", (event) => {
    if (event.target === $("lightbox")) $("lightbox").close();
  });
}

// ---------- 오시는 길 ----------
function renderLocation() {
  const query = encodeURIComponent(WEDDING.venue.address);
  $("naver-map").href = `https://map.naver.com/p/search/${query}`;
  $("kakao-map").href = `https://map.kakao.com/link/search/${query}`;
  $("copy-address").addEventListener("click", () => {
    copyText(WEDDING.venue.address, "주소를 복사했습니다");
  });

  WEDDING.transport.forEach(({ type, text }) => {
    const item = createElement("div");
    item.append(createElement("dt", "", type), createElement("dd", "", text));
    $("transport").append(item);
  });
}

// ---------- 연락하기 ----------
function renderContacts() {
  WEDDING.contacts.forEach(({ role, name, phone }) => {
    const item = createElement("li");
    const person = createElement("span", "person");
    person.append(createElement("span", "role", role), name);

    const call = createElement("a", "button", "전화");
    call.href = `tel:${phone}`;
    call.setAttribute("aria-label", `${role} ${name}에게 전화`);

    const message = createElement("a", "button", "문자");
    message.href = `sms:${phone}`;
    message.setAttribute("aria-label", `${role} ${name}에게 문자`);

    item.append(person, call, message);
    $("contacts").append(item);
  });
}

// ---------- 계좌번호 ----------
function renderAccounts() {
  WEDDING.accounts.forEach(({ title, list }) => {
    const group = createElement("details", "account-group");
    group.append(createElement("summary", "", title));

    list.forEach(({ role, name, bank, number }) => {
      const account = createElement("div", "account");
      const text = createElement("div", "account-text");
      const person = createElement("p");
      person.append(createElement("span", "role", role), name);
      text.append(person, createElement("p", "account-number", `${bank} ${number}`));

      const button = createElement("button", "button", "복사");
      button.type = "button";
      button.setAttribute("aria-label", `${role} ${name} 계좌번호 복사`);
      button.addEventListener("click", () => {
        copyText(`${bank} ${number}`, "계좌번호를 복사했습니다");
      });

      account.append(text, button);
      group.append(account);
    });
    $("accounts").append(group);
  });
}

// ---------- 복사, 공유, 알림 ----------
async function copyText(text, successMessage) {
  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch {
    // 클립보드 기능을 쓸 수 없는 브라우저를 위한 방법
    const textarea = createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();
    copied = document.execCommand("copy");
    textarea.remove();
  }
  showToast(copied ? successMessage : "복사하지 못했습니다. 길게 눌러 복사해 주세요");
}

async function shareInvitation() {
  if (navigator.share && location.protocol.startsWith("http")) {
    try {
      await navigator.share({ title: document.title, url: location.href });
      return;
    } catch (error) {
      if (error.name === "AbortError") return; // 사용자가 공유를 취소한 경우
    }
  }
  copyText(location.href, "청첩장 주소를 복사했습니다");
}

let toastTimer;
function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2000);
}

// ---------- 시작 ----------
fillTexts();
renderCalendar();
renderDday();
renderGallery();
renderLocation();
renderContacts();
renderAccounts();
$("share").addEventListener("click", shareInvitation);
