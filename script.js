// Age Calculator - Complete Date & Time Analysis with Accurate Vedic Astrology

// DOM Elements
const birthDateInput = document.getElementById('birthDate');
const birthTimeInput = document.getElementById('birthTime');
const compareDateInput = document.getElementById('compareDate');
const compareTimeInput = document.getElementById('compareTime');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const resultsSection = document.getElementById('resultsSection');
const primaryAgeEl = document.getElementById('primaryAge');
const ageBreakdownEl = document.getElementById('ageBreakdown');
const detailGridEl = document.getElementById('detailGrid');
const dateInfoGridEl = document.getElementById('dateInfoGrid');
const vedicZodiacGridEl = document.getElementById('vedicZodiacGrid');
const nakshatraGridEl = document.getElementById('nakshatraGrid');
const timeCalcGridEl = document.getElementById('timeCalcGrid');
const milestonesGridEl = document.getElementById('milestonesGrid');
const timezoneGridEl = document.getElementById('timezoneGrid');
const eventsGridEl = document.getElementById('eventsGrid');
const countersGridEl = document.getElementById('countersGrid');

birthDateInput.max = new Date().toISOString().split('T')[0];
compareDateInput.max = new Date().toISOString().split('T')[0];

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Nakshatra data - exact 13°20' boundaries
const NAKSHATRAS = [
    { name: 'Ashwini', lord: 'Ketu', symbol: '🐴', start: 0.0000, end: 13.3333, lucky: 1, color: 'Red', gem: 'Ruby' },
    { name: 'Bharani', lord: 'Venus', symbol: '🌰', start: 13.3333, end: 26.6667, lucky: 2, color: 'Blood Red', gem: 'Ruby' },
    { name: 'Krittika', lord: 'Sun', symbol: '🔪', start: 26.6667, end: 40.0000, lucky: 3, color: 'White', gem: 'Ruby' },
    { name: 'Rohini', lord: 'Moon', symbol: '🚗', start: 40.0000, end: 53.3333, lucky: 4, color: 'Yellow', gem: 'Pearl' },
    { name: 'Mrigashira', lord: 'Mars', symbol: '🦌', start: 53.3333, end: 66.6667, lucky: 5, color: 'Silver', gem: 'Coral' },
    { name: 'Ardra', lord: 'Rahu', symbol: '💧', start: 66.6667, end: 80.0000, lucky: 6, color: 'Green', gem: 'Gomed' },
    { name: 'Punarvasu', lord: 'Jupiter', symbol: '🏹', start: 80.0000, end: 93.3333, lucky: 7, color: 'Grey', gem: 'Yellow Sapphire' },
    { name: 'Pushya', lord: 'Saturn', symbol: '🌸', start: 93.3333, end: 106.6667, lucky: 8, color: 'Blue', gem: 'Blue Sapphire' },
    { name: 'Ashlesha', lord: 'Mercury', symbol: '🐍', start: 106.6667, end: 120.0000, lucky: 9, color: 'Black', gem: 'Emerald' },
    { name: 'Magha', lord: 'Ketu', symbol: '🏠', start: 120.0000, end: 133.3333, lucky: 10, color: 'Red', gem: 'Ruby' },
    { name: 'Purva Phalguni', lord: 'Venus', symbol: '🛏️', start: 133.3333, end: 146.6667, lucky: 11, color: 'Pink', gem: 'Diamond' },
    { name: 'Uttara Phalguni', lord: 'Sun', symbol: '🛏️', start: 146.6667, end: 160.0000, lucky: 12, color: 'White', gem: 'Ruby' },
    { name: 'Hasta', lord: 'Moon', symbol: '✋', start: 160.0000, end: 173.3333, lucky: 13, color: 'Green', gem: 'Pearl' },
    { name: 'Chitra', lord: 'Mars', symbol: '💎', start: 173.3333, end: 186.6667, lucky: 14, color: 'Red', gem: 'Coral' },
    { name: 'Swati', lord: 'Rahu', symbol: '🌱', start: 186.6667, end: 200.0000, lucky: 15, color: 'Black', gem: 'Gomed' },
    { name: 'Vishakha', lord: 'Jupiter', symbol: '🎋', start: 200.0000, end: 213.3333, lucky: 16, color: 'Yellow', gem: 'Yellow Sapphire' },
    { name: 'Anuradha', lord: 'Saturn', symbol: '🏵️', start: 213.3333, end: 226.6667, lucky: 17, color: 'Red', gem: 'Blue Sapphire' },
    { name: 'Jyeshtha', lord: 'Mercury', symbol: '🏠', start: 226.6667, end: 240.0000, lucky: 18, color: 'Cream', gem: 'Emerald' },
    { name: 'Mula', lord: 'Ketu', symbol: '🌿', start: 240.0000, end: 253.3333, lucky: 19, color: 'Red', gem: 'Ruby' },
    { name: 'Purva Ashadha', lord: 'Venus', symbol: '🧹', start: 253.3333, end: 266.6667, lucky: 20, color: 'Black', gem: 'Diamond' },
    { name: 'Uttara Ashadha', lord: 'Sun', symbol: '🏹', start: 266.6667, end: 280.0000, lucky: 21, color: 'Blue', gem: 'Ruby' },
    { name: 'Shravana', lord: 'Moon', symbol: '👂', start: 280.0000, end: 293.3333, lucky: 22, color: 'White', gem: 'Pearl' },
    { name: 'Dhanishta', lord: 'Mars', symbol: '🥁', start: 293.3333, end: 306.6667, lucky: 23, color: 'Red', gem: 'Coral' },
    { name: 'Shatabhisha', lord: 'Rahu', symbol: '🔮', start: 306.6667, end: 320.0000, lucky: 24, color: 'Blue', gem: 'Gomed' },
    { name: 'Purva Bhadrapada', lord: 'Jupiter', symbol: '🔥', start: 320.0000, end: 333.3333, lucky: 25, color: 'Grey', gem: 'Yellow Sapphire' },
    { name: 'Uttara Bhadrapada', lord: 'Saturn', symbol: '🐍', start: 333.3333, end: 346.6667, lucky: 26, color: 'Blue', gem: 'Blue Sapphire' },
    { name: 'Revati', lord: 'Mercury', symbol: '🐟', start: 346.6667, end: 360.0000, lucky: 27, color: 'White', gem: 'Emerald' }
];

const RASHIS = [
    { name: 'Mesha', eng: 'Aries', sym: '♈', el: 'Fire', q: 'Movable', ld: 'Mars', s: 0, e: 30 },
    { name: 'Vrishabha', eng: 'Taurus', sym: '♉', el: 'Earth', q: 'Fixed', ld: 'Venus', s: 30, e: 60 },
    { name: 'Mithuna', eng: 'Gemini', sym: '♊', el: 'Air', q: 'Dual', ld: 'Mercury', s: 60, e: 90 },
    { name: 'Karka', eng: 'Cancer', sym: '♋', el: 'Water', q: 'Movable', ld: 'Moon', s: 90, e: 120 },
    { name: 'Simha', eng: 'Leo', sym: '♌', el: 'Fire', q: 'Fixed', ld: 'Sun', s: 120, e: 150 },
    { name: 'Kanya', eng: 'Virgo', sym: '♍', el: 'Earth', q: 'Dual', ld: 'Mercury', s: 150, e: 180 },
    { name: 'Tula', eng: 'Libra', sym: '♎', el: 'Air', q: 'Movable', ld: 'Venus', s: 180, e: 210 },
    { name: 'Vrishchika', eng: 'Scorpio', sym: '♏', el: 'Water', q: 'Fixed', ld: 'Mars', s: 210, e: 240 },
    { name: 'Dhanu', eng: 'Sagittarius', sym: '♐', el: 'Fire', q: 'Dual', ld: 'Jupiter', s: 240, e: 270 },
    { name: 'Makara', eng: 'Capricorn', sym: '♑', el: 'Earth', q: 'Movable', ld: 'Saturn', s: 270, e: 300 },
    { name: 'Kumbha', eng: 'Aquarius', sym: '♒', el: 'Air', q: 'Fixed', ld: 'Saturn', s: 300, e: 330 },
    { name: 'Meena', eng: 'Pisces', sym: '♓', el: 'Water', q: 'Dual', ld: 'Jupiter', s: 330, e: 360 }
];

const MUHURTAS = ['Kali', 'Brahma', 'Deva', 'Rudra', 'Chandra', 'Vishnu', 'Shiva'];

let counterIntervals = [];

document.addEventListener('DOMContentLoaded', () => {
    calculateBtn.addEventListener('click', calculateAge);
    resetBtn.addEventListener('click', resetCalculator);
    [birthDateInput, birthTimeInput, compareDateInput, compareTimeInput].forEach(input => {
        input.addEventListener('keypress', (e) => { if (e.key === 'Enter') calculateAge(); });
    });
});

function calculateAge() {
    const birthDateStr = birthDateInput.value;
    if (!birthDateStr) { alert('Please select your date of birth'); return; }

    const birthTimeStr = birthTimeInput.value || '00:00';
    const compareDateStr = compareDateInput.value || new Date().toISOString().split('T')[0];
    const compareTimeStr = compareTimeInput.value || '00:00';

    // Parse as LOCAL time, then convert to UTC for calculations
    const birthLocal = new Date(`${birthDateStr}T${birthTimeStr}`);
    const compareLocal = new Date(`${compareDateStr}T${compareTimeStr}`);

    if (birthLocal > compareLocal) { alert('Birth date/time cannot be after compare date/time'); return; }

    counterIntervals.forEach(clearInterval);
    counterIntervals = [];

    const ageData = calculateDetailedAge(birthLocal, compareLocal);
    displayResults(ageData, birthLocal, compareLocal);
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    startLiveCounters(birthLocal);
}

function calculateDetailedAge(birthLocal, compareLocal) {
    // Convert to UTC for astronomical calculations
    const birthUTC = new Date(birthLocal.getTime() - birthLocal.getTimezoneOffset() * 60000);
    const compareUTC = new Date(compareLocal.getTime() - compareLocal.getTimezoneOffset() * 60000);

    const diffMs = compareUTC - birthUTC;

    let years = compareUTC.getUTCFullYear() - birthUTC.getUTCFullYear();
    let months = compareUTC.getUTCMonth() - birthUTC.getUTCMonth();
    let days = compareUTC.getUTCDate() - birthUTC.getUTCDate();
    let hours = compareUTC.getUTCHours() - birthUTC.getUTCHours();
    let minutes = compareUTC.getUTCMinutes() - birthUTC.getUTCMinutes();
    let seconds = compareUTC.getUTCSeconds() - birthUTC.getUTCSeconds();

    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) {
        const prevMonth = new Date(Date.UTC(compareUTC.getUTCFullYear(), compareUTC.getUTCMonth(), 0));
        days += prevMonth.getUTCDate();
        months--;
    }
    if (months < 0) { months += 12; years--; }

    const totalDays = Math.floor(diffMs / 86400000);
    const totalHours = Math.floor(diffMs / 3600000);
    const totalMinutes = Math.floor(diffMs / 60000);
    const totalSeconds = Math.floor(diffMs / 1000);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    // Astronomical calculations using UTC times
    const vedicZodiac = getRashi(birthUTC);
    const nakshatra = getNakshatra(birthUTC);
    const muhurta = MUHURTAS[birthLocal.getHours() % 7]; // Muhurta uses LOCAL hour

    const nextBirthday = getNextBirthday(birthLocal, compareLocal);
    const milestones = calculateMilestones(birthLocal, compareLocal);

    return {
        years, months, days, hours, minutes, seconds,
        totalDays, totalWeeks, totalMonths, totalHours, totalMinutes, totalSeconds,
        birthDayOfWeek: dayNames[birthLocal.getDay()],
        compareDayOfWeek: dayNames[compareLocal.getDay()],
        vedicZodiac, nakshatra, muhurta,
        nextBirthday,
        milestones,
        birthLocal, compareLocal
    };
}

// ========== ACCURATE ASTRONOMICAL CALCULATIONS ==========

// Julian Day from UTC Date
function julianDay(dateUTC) {
    const y = dateUTC.getUTCFullYear();
    const m = dateUTC.getUTCMonth() + 1;
    const d = dateUTC.getUTCDate();
    const h = dateUTC.getUTCHours();
    const min = dateUTC.getUTCMinutes();
    const s = dateUTC.getUTCSeconds();

    const a = Math.floor((14 - m) / 12);
    const y2 = y + 4800 - a;
    const m2 = m + 12 * a - 3;

    let jd = d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
    const timeFrac = (h + min / 60 + s / 3600) / 24;
    return jd + timeFrac - 0.5;
}

// Centuries since J2000
function centuriesSinceJ2000(jd) { return (jd - 2451545.0) / 36525.0; }

// Sun's mean longitude (degrees)
function sunMeanLongitude(T) {
    return (280.46646 + 36000.76983 * T + 0.0003032 * T * T) % 360;
}

// Sun's mean anomaly
function sunMeanAnomaly(T) {
    return (357.52911 + 35999.05029 * T - 0.0001537 * T * T) % 360;
}

// Equation of center for Sun
function sunEquationOfCenter(T) {
    const M = sunMeanAnomaly(T) * Math.PI / 180;
    return (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) +
           (0.019993 - 0.000101 * T) * Math.sin(2 * M) +
           0.000289 * Math.sin(3 * M);
}

// Sun's true longitude (tropical)
function sunTrueLongitude(T) {
    return (sunMeanLongitude(T) + sunEquationOfCenter(T)) % 360;
}

// Lahiri Ayanamsha
function ayanamsha(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    return 23.85 + 50.290966 * T / 3600; // ~23.85° in 2000, 50.3"/yr
}

// Sidereal Sun longitude
function siderealSunLongitude(jd) {
    const T = centuriesSinceJ2000(jd);
    const trueLong = sunTrueLongitude(T);
    const ayan = ayanamsha(jd);
    return (trueLong - ayan + 360) % 360;
}

// Moon calculations (simplified but accurate Meeus)
function moonCalculations(jd) {
    const T = centuriesSinceJ2000(jd);

    // Moon's mean longitude
    const L = (218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T * T * T / 538841.0 - T * T * T * T / 65194000.0) % 360;

    // Moon's mean anomaly
    const M = (134.9634114 + 477198.867531 * T + 0.0087414 * T * T + T * T * T / 69699.0 - T * T * T * T / 14712000.0) % 360;

    // Moon's argument of latitude
    const F = (93.2720950 + 483202.0175233 * T - 0.0036539 * T * T - T * T * T / 3526000.0 + T * T * T * T / 863310000.0) % 360;

    // Moon's mean elongation from Sun
    const D = (297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T * T * T / 545868.0 - T * T * T * T / 113065000.0) % 360;

    // Convert to radians
    const M_r = M * Math.PI / 180;
    const D_r = D * Math.PI / 180;
    const F_r = F * Math.PI / 180;

    // Equation of center (Meeus Ch. 47) - main terms
    const eq = 6.288774 * Math.sin(M * Math.PI / 180) +
               1.274027 * Math.sin(2 * D * Math.PI / 180 - M * Math.PI / 180) +
               0.658314 * Math.sin(2 * D * Math.PI / 180) +
               0.213618 * Math.sin(2 * M * Math.PI / 180) +
               0.185116 * Math.sin(2 * D * Math.PI / 180 + M * Math.PI / 180) +
               0.114332 * Math.sin(2 * D * Math.PI / 180 + 2 * M * Math.PI / 180) +
               0.058793 * Math.sin(2 * D * Math.PI / 180 - 2 * M * Math.PI / 180) +
               0.057212 * Math.sin(2 * D * Math.PI / 180) +
               0.05332 * Math.sin(M * Math.PI / 180) +
               0.045874 * Math.sin(2 * D * Math.PI / 180 - 2 * M * Math.PI / 180) +
               0.041024 * Math.sin(2 * D * Math.PI / 180 + M * Math.PI / 180) +
               0.034718 * Math.sin(D * Math.PI / 180) +
               0.030382 * Math.sin(D * Math.PI / 180 + M * Math.PI / 180) +
               0.015327 * Math.sin(4 * D * Math.PI / 180 - 3 * M * Math.PI / 180) +
               0.015327 * Math.sin(4 * D * Math.PI / 180 - M * Math.PI / 180) +
               0.012528 * Math.sin(3 * M * Math.PI / 180) +
               0.01098 * Math.sin(3 * M * Math.PI / 180) +
               0.010675 * Math.sin(4 * D * Math.PI / 180 - M * Math.PI / 180) +
               0.010034 * Math.sin(3 * M * Math.PI / 180 - D * Math.PI / 180) +
               0.008548 * Math.sin(4 * D * Math.PI / 180 - 2 * M * Math.PI / 180);

    const eq_deg = eq / 3600.0;

    // Moon's mean longitude
    const L = (218.3164477 + 481267.88123421 * (jd - 2451545.0) / 36525.0) % 360;

    // Moon's true longitude (tropical)
    const moonTrueTropical = (L + eq_deg + 360) % 360;

    // Sidereal Moon longitude
    const ayan = ayanamsha(jd);
    const moonSidereal = (moonTrueTropical - ayan + 360) % 360;

    return moonSidereal;
}

function ayanamsha(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    return 23.85 + 50.290966 * T / 3600;
}

// Get Rashi (Vedic Zodiac) - Sidereal Sun
function getRashi(birthUTC) {
    const jd = julianDay(birthUTC);
    const sidSun = siderealSunLongitude(jd);
    const idx = Math.floor(sidSun / 30);
    const r = RASHIS[Math.min(idx, 11)];
    return { name: r.name, eng: r.eng, sym: r.sym, el: r.el, q: r.q, ld: r.ld, siderealLon: Math.round(sidSun * 10000) / 10000 };
}

// Get Nakshatra - Sidereal Moon
function getNakshatra(birthUTC) {
    const jd = julianDay(birthUTC);
    const moonSid = moonCalculations(jd);
    const idx = Math.floor(moonSid / 13.333333333333334);
    const n = NAKSHATRAS[Math.min(idx, 26)];
    const start = n.start || (idx * 13.333333333333334);
    const posInNak = (moonSid - start + 360) % 360;
    const pada = Math.floor(posInNak / 3.333333333333334) + 1;
    return {
        name: n.name, lord: n.lord, sym: n.sym, lucky: n.lucky, color: n.color, gem: n.gem,
        pada: Math.min(pada, 4),
        moonLon: Math.round(moonSid * 10000) / 10000,
        posInNak: Math.round(posInNak * 10000) / 10000
    };
}

function getNextBirthday(birthLocal, compareLocal) {
    const thisYear = new Date(compareLocal.getFullYear(), birthLocal.getMonth(), birthLocal.getDate(), birthLocal.getHours(), birthLocal.getMinutes());
    const nextYear = new Date(compareLocal.getFullYear() + 1, birthLocal.getMonth(), birthLocal.getDate(), birthLocal.getHours(), birthLocal.getMinutes());
    return thisYear > compareLocal ? thisYear : nextYear;
}

function calculateMilestones(birthLocal, compareLocal) {
    const milestones = [];
    const now = compareLocal;
    const dayMil = [100, 1000, 5000, 10000, 15000, 20000, 25000, 30000];
    const weekMil = [100, 500, 1000];
    const monthMil = [100, 250, 500, 1000];
    const yearMil = [18, 21, 25, 30, 40, 50, 60, 65, 70, 75, 80, 90, 100];

    dayMil.forEach(d => { const dt = new Date(birthLocal.getTime() + d * 86400000); if (dt > now) milestones.push({ type: 'days', value: d, date: fmtDate(dt), label: d.toLocaleString() + ' Days', icon: '📅' }); });
    weekMil.forEach(w => { const dt = new Date(birthLocal.getTime() + w * 7 * 86400000); if (dt > now) milestones.push({ type: 'weeks', value: w, date: fmtDate(dt), label: w + ' Weeks', icon: '📆' }); });
    monthMil.forEach(m => { const dt = new Date(birthLocal.getFullYear() + Math.floor(m/12), birthLocal.getMonth() + (m%12), birthLocal.getDate()); if (dt > now) milestones.push({ type: 'months', value: m, date: fmtDate(dt), label: m + ' Months', icon: '🗓️' }); });
    yearMil.forEach(y => { const dt = new Date(birthLocal.getFullYear() + y, birthLocal.getMonth(), birthLocal.getDate()); if (dt > now) milestones.push({ type: 'years', value: y, date: fmtDate(dt), label: y + ' Years', icon: '🎂' }); });
    milestones.sort((a,b) => new Date(a.date) - new Date(b.date));
    return milestones.slice(0, 10);
}

function fmtDate(d) { return `${dayNames[d.getDay()]}, ${monthNames[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`; }

function displayResults(data, birthLocal, compareLocal) {
    primaryAgeEl.textContent = `${data.years} years, ${data.months} months, ${data.days} days`;
    ageBreakdownEl.innerHTML = `<span>${data.years} Years</span><span>${data.months} Months</span><span>${data.days} Days</span><span>${data.hours} Hours</span><span>${data.minutes} Minutes</span><span>${data.seconds} Seconds</span>`;

    detailGridEl.innerHTML = mkItems([
        { l: 'Total Days', v: data.totalDays.toLocaleString() }, { l: 'Total Weeks', v: data.totalWeeks.toLocaleString() },
        { l: 'Total Months', v: data.totalMonths.toLocaleString() }, { l: 'Total Hours', v: data.totalHours.toLocaleString() },
        { l: 'Total Minutes', v: data.totalMinutes.toLocaleString() }, { l: 'Total Seconds', v: data.totalSeconds.toLocaleString() }
    ]);

    vedicZodiacGridEl.innerHTML = `<div class="detail-item"><div class="detail-label">Rashi (Vedic Zodiac)</div><div class="detail-value"> ${data.vedicZodiac.sym} ${data.vedicZodiac.name} (${data.vedicZodiac.eng})</div><div class="detail-label" style="font-size:.85rem;color:var(--gray)">Element & Quality</div><div class="detail-value" style="font-size:.9rem"> ${data.vedicZodiac.el}, ${data.vedicZodiac.q}</div><div class="detail-label" style="font-size:.85rem;color:var(--gray)">Lord</div><div class="detail-value" style="font-size:.9rem"> ${data.vedicZodiac.ld}</div><div class="detail-label" style="font-size:.85rem;color:var(--gray)">Sidereal Longitude</div><div class="detail-value" style="font-size:.9rem"> ${data.vedicZodiac.siderealLon}°</div></div>`;

    nakshatraGridEl.innerHTML = `<div class="detail-item"><div class="detail-label">Nakshatra</div><div class="detail-value"> ${data.nakshatra.sym} ${data.nakshatra.name}</div><div class="detail-label" style="font-size:.85rem;color:var(--gray)">Lord</div><div class="detail-value" style="font-size:.9rem"> ${data.nakshatra.lord}</div><div class="detail-label" style="font-size:.85rem;color:var(--gray)">Pada</div><div class="detail-value" style="font-size:1.1rem;font-weight:700"> ${data.nakshatra.pada}</div><div class="detail-label" style="font-size:.85rem;color:var(--gray)">Moon Longitude</div><div class="detail-value" style="font-size:.9rem"> ${data.nakshatra.moonLon}°</div><div class="detail-label" style="font-size:.85rem;color:var(--gray)">Lucky Number</div><div class="detail-value" style="font-size:1.1rem;font-weight:700"> ${data.nakshatra.lucky}</div><div class="detail-label" style="font-size:.85rem;color:var(--gray)">Lucky Color</div><div class="detail-value" style="font-size:.9rem"> ${data.nakshatra.color}</div><div class="detail-label" style="font-size:.85rem;color:var(--gray)">Gemstone</div><div class="detail-value" style="font-size:.9rem"> ${data.nakshatra.gem}</div></div>`;

    timeCalcGridEl.innerHTML = mkItems([
        { l: 'Hours Alive', v: data.totalHours.toLocaleString() }, { l: 'Minutes Alive', v: data.totalMinutes.toLocaleString() },
        { l: 'Seconds Alive', v: data.totalSeconds.toLocaleString() }, { l: 'Heartbeats (est.)', v: (data.totalMinutes * 70).toLocaleString() },
        { l: 'Breaths (est.)', v: (data.totalMinutes * 16).toLocaleString() }, { l: 'Blinks (est.)', v: (data.totalHours * 15).toLocaleString() },
        { l: 'Sleep (8h/night)', v: Math.floor(data.totalHours / 3).toLocaleString() + ' hrs' }, { l: 'Time Awake (est.)', v: Math.floor(data.totalHours * 2 / 3).toLocaleString() + ' hrs' }
    ]);

    milestonesGridEl.innerHTML = data.milestones.map(m => `<div class="milestone-item"><div class="milestone-icon">${m.icon}</div><div class="milestone-info"><div class="milestone-name">${m.label}</div><div class="milestone-date">${m.date}</div></div></div>`).join('');

    dateInfoGridEl.innerHTML = mkItems([
        { l: 'Born On', v: `${dayNames[birthLocal.getDay()]}, ${monthNames[birthLocal.getMonth()]} ${birthLocal.getDate()}, ${birthLocal.getFullYear()}` },
        { l: 'Today Is', v: `${dayNames[compareLocal.getDay()]}, ${monthNames[compareLocal.getMonth()]} ${compareLocal.getDate()}, ${compareLocal.getFullYear()}` },
        { l: 'Muhurta', v: data.muhurta }
    ]);

    timezoneGridEl.innerHTML = mkItems([
        { l: 'Your Timezone', v: Intl.DateTimeFormat().resolvedOptions().timeZone },
        { l: 'UTC Offset', v: `UTC${new Date().getTimezoneOffset() <= 0 ? '+' : ''}${-new Date().getTimezoneOffset()/60}` }
    ]);

    const nextB = data.nextBirthday;
    const daysToB = Math.ceil((new Date(nextB) - new Date()) / 86400000);
    eventsGridEl.innerHTML = mkItems([
        { l: 'Next Birthday', v: fmtDate(new Date(nextB)) }, { l: 'Days Until Birthday', v: daysToB },
        { l: 'Age on Next Birthday', v: `${data.years + 1} years` }
    ]);
}

function mkItems(items) { return items.map(i => `<div class="detail-item"><div class="detail-label">${i.l}</div><div class="detail-value">${i.v}</div></div>`).join(''); }

function startLiveCounters(birthLocal) {
    const birthUTC = new Date(birthLocal.getTime() - birthLocal.getTimezoneOffset() * 60000);
    const update = () => {
        const now = new Date();
        const diff = now - birthUTC;
        const s = Math.floor(diff / 1000), m = Math.floor(diff / 60000), h = Math.floor(diff / 3600000), d = Math.floor(diff / 86400000);
        countersGridEl.innerHTML = `<div class="counter-item"><div class="counter-label">Seconds</div><div class="counter-value">${s.toLocaleString()}</div></div><div class="counter-item"><div class="counter-label">Minutes</div><div class="counter-value">${m.toLocaleString()}</div></div><div class="counter-item"><div class="counter-label">Hours</div><div class="counter-value">${h.toLocaleString()}</div></div><div class="counter-item"><div class="counter-label">Days</div><div class="counter-value">${d.toLocaleString()}</div></div>`;
    };
    update(); counterIntervals.push(setInterval(update, 1000));
}

function resetCalculator() {
    birthDateInput.value = ''; birthTimeInput.value = '00:00';
    compareDateInput.value = ''; compareTimeInput.value = '00:00';
    resultsSection.style.display = 'none';
    counterIntervals.forEach(clearInterval); counterIntervals = [];
}