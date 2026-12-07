const FULL_DASH_ARRAY = 283;

const DEFAULT_TIME_LIMIT = 90 * 60;
const requestedMinutes = Number(new URLSearchParams(location.search).getAll("time").pop());
const requestedSeconds = Math.round(requestedMinutes * 60);
// Compare in minutes so values like 2.05 (123 seconds) survive floating-point conversion.
const TIME_LIMIT = requestedSeconds > 0 &&
    requestedMinutes === requestedSeconds / 60 &&
    Number.isSafeInteger(Date.now() + requestedSeconds * 1000)
    ? requestedSeconds
    : DEFAULT_TIME_LIMIT;
let timeLeft = TIME_LIMIT;
let timerInterval = null;

document.getElementById("app").innerHTML = `
<span class="base-timer">
  <svg class="base-timer__svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="base-timer__circle">
      <circle class="base-timer__path-elapsed" cx="50" cy="50" r="45"></circle>
      <path
        id="base-timer-path-remaining"
        stroke-dasharray="283"
        class="base-timer__path-remaining"
        d="
          M 50, 50
          m -45, 0
          a 45,45 0 1,0 90,0
          a 45,45 0 1,0 -90,0
        "
      ></path>
    </g>
  </svg>
  <span id="base-timer-label" class="base-timer__label">&#127937;${formatTime(
    timeLeft
  )}</span>
</span>
`;

//startTimer();

function onTimesUp() {
    clearInterval(timerInterval);
}

function startTimer() {
    const app = document.getElementById("app");
    const deadline = Date.now() + TIME_LIMIT * 1000;
    timerInterval = setInterval(() => {
        timeLeft = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        document.getElementById("base-timer-label").innerHTML = formatTime(
            timeLeft
        );
        const remainingFraction = Math.min(1, timeLeft / TIME_LIMIT);
        app.style.setProperty("--time-remaining", `${remainingFraction * 100}%`);
        setCircleDasharray(remainingFraction);

        if (timeLeft === 0) {
            onTimesUp();
        }
    }, 1000);
    app.onclick = null;
    app.removeAttribute("aria-label");
    app.setAttribute("aria-disabled", "true");
}

function formatTime(time) {
    const minutes = Math.floor(time / 60);
    let seconds = time % 60;

    if (seconds < 10) {
        seconds = `0${seconds}`;
    }

    return `${minutes}:${seconds}`;
}

function setCircleDasharray(remainingFraction) {
    const dashFraction = Math.max(0, remainingFraction - (1 - remainingFraction) / TIME_LIMIT);
    const circleDasharray = `${Math.round(dashFraction * FULL_DASH_ARRAY)} ${FULL_DASH_ARRAY}`;
    document
        .getElementById("base-timer-path-remaining")
        .setAttribute("stroke-dasharray", circleDasharray);
}
