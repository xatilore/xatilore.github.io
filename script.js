(() => {
  const $ = (id) => document.getElementById(id);

  const hourEl = $("hours");
  const minuteEl = $("minutes");
  const secondEl = $("seconds");
  const resetDateEl = $("reset-date");
  const localResetEl = $("local-reset");
  const progressEl = $("day-progress");
  const progressValueEl = $("progress-value");

  const pad = (value) => String(value).padStart(2, "0");

  function getNextUtcMidnight(now) {
    const next = new Date(now);
    next.setUTCHours(24, 0, 0, 0);
    return next;
  }

  function updateCountdown() {
    const now = new Date();
    const nextReset = getNextUtcMidnight(now);

    const millisecondsLeft = Math.max(
      0,
      nextReset.getTime() - now.getTime()
    );

    const totalSeconds = Math.floor(millisecondsLeft / 1000);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    hourEl.textContent = pad(hours);
    minuteEl.textContent = pad(minutes);
    secondEl.textContent = pad(seconds);

    resetDateEl.textContent = new Intl.DateTimeFormat(undefined, {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    }).format(nextReset);

    localResetEl.textContent = new Intl.DateTimeFormat(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short"
    }).format(nextReset);

    const elapsedToday =
      now.getUTCHours() * 3600 +
      now.getUTCMinutes() * 60 +
      now.getUTCSeconds();

    const progress = (elapsedToday / 86400) * 100;

    progressEl.style.width = `${progress}%`;
    progressValueEl.textContent = `${progress.toFixed(1)}%`;
  }

  updateCountdown();
  setInterval(updateCountdown, 250);
})();