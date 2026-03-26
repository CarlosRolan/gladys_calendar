const calendarGrid = document.getElementById("calendar-grid");
const calendarTitle = document.querySelector(".calendar-title");

const monthName = "MARCH";
const daysInMonth = 30;
const startColumn = 3; // 1 = Monday, 2 = Tuesday, 3 = Wednesday...

const cardColors = ["blue", "yellow", "pink", "purple"];

function renderTitle() {
  const letterClasses = ["c1", "c2", "c3", "c4", "c5"];
  calendarTitle.innerHTML = "";

  monthName.split("").forEach((letter, index) => {
    const span = document.createElement("span");
    span.textContent = letter;
    span.className = letterClasses[index % letterClasses.length];
    calendarTitle.appendChild(span);
  });
}

function createEmptySlots(amount) {
  for (let i = 0; i < amount; i += 1) {
    const empty = document.createElement("div");
    empty.className = "empty-slot";
    calendarGrid.appendChild(empty);
  }
}

function createDayCard(dayNumber, color) {
  const card = document.createElement("div");
  card.className = `day-card color-${color}`;

  const number = document.createElement("div");
  number.className = `day-number color-${color}`;
  number.textContent = dayNumber;

  const textarea = document.createElement("textarea");
  textarea.className = "day-input";
  //textarea.placeholder = "Write here...";
  textarea.dataset.day = dayNumber;

  const savedText = localStorage.getItem(`april-day-${dayNumber}`);
  if (savedText) {
    textarea.value = savedText;
  }

  textarea.addEventListener("input", (event) => {
    localStorage.setItem(`april-day-${dayNumber}`, event.target.value);
  });

  card.appendChild(number);
  card.appendChild(textarea);

  return card;
}

function renderCalendar() {
  renderTitle();
  createEmptySlots(startColumn - 1);

  for (let day = 1; day <= daysInMonth; day += 1) {
    const color = cardColors[(day - 1) % cardColors.length];
    const dayCard = createDayCard(day, color);
    calendarGrid.appendChild(dayCard);
  }
}

renderCalendar();