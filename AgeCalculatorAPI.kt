/**
 * Age Calculator API - Kotlin Version for Android
 *
 * A native Kotlin implementation of Vedic astrology calculations
 * for Android apps. No external dependencies required.
 *
 * Usage:
 *   val calculator = AgeCalculator()
 *   val result = calculator.calculateAge(
 *       birthDate = "1990-05-15",
 *       birthTime = "14:30"
 *   )
 */

package com.example.agecalculator

import java.time.LocalDate
import java.time.LocalDateTime
import java.time.LocalTime
import java.time.ZoneOffset
import java.time.format.DateTimeFormatter
import java.util.concurrent.TimeUnit

/**
 * Main API class for age and Vedic astrology calculations
 */
class AgeCalculator {

    // ============================================
    // DATA CLASSES
    // ============================================

    data class AgeResult(
        val years: Int,
        val months: Int,
        val days: Int,
        val hours: Int,
        val minutes: Int,
        val seconds: Int,
        val totalDays: Long,
        val totalWeeks: Long,
        val totalMonths: Long,
        val totalHours: Long,
        val totalMinutes: Long,
        val totalSeconds: Long,
        val formatted: String
    )

    data class Rashi(
        val name: String,
        val english: String,
        val symbol: String,
        val element: String,
        val quality: String,
        val lord: String,
        val degrees: String,
        val siderealLongitude: Double
    )

    data class Nakshatra(
        val name: String,
        val lord: String,
        val symbol: String,
        val degrees: String,
        val luckyNumber: Int,
        val color: String,
        val gemstone: String,
        val pada: Int,
        val moonSiderealLongitude: Double,
        val positionInNakshatra: Double
    )

    data class VedicAstrology(
        val rashi: Rashi,
        val nakshatra: Nakshatra,
        val muhurta: String,
        val ayanamsha: Double,
        val birthJulianDay: Double
    )

    data class Milestone(
        val type: String,
        val value: Int,
        val date: String,
        val label: String
    )

    data class FullResult(
        val age: AgeResult,
        val vedic: VedicAstrology,
        val nextBirthday: String,
        val daysUntilBirthday: Long,
        val milestones: List<Milestone>,
        val currentTime: String,
        val birthDateTime: String
    )

    // ============================================
    // CONSTANTS
    // ============================================

    private val NAKSHATRAS = listOf(
        NakshatraData("Ashwini", "Ketu", "🐴", "0°00' - 13°20'", 1, "Red", "Ruby"),
        NakshatraData("Bharani", "Venus", "🌰", "13°20' - 26°40'", 2, "Blood Red", "Ruby"),
        NakshatraData("Krittika", "Sun", "🔪", "26°40' - 40°00'", 3, "White", "Ruby"),
        NakshatraData("Rohini", "Moon", "🚗", "40°00' - 53°20'", 4, "Yellow", "Pearl"),
        NakshatraData("Mrigashira", "Mars", "🦌", "53°20' - 66°40'", 5, "Silver", "Coral"),
        NakshatraData("Ardra", "Rahu", "💧", "66°40' - 80°00'", 6, "Green", "Gomed"),
        NakshatraData("Punarvasu", "Jupiter", "🏹", "80°00' - 93°20'", 7, "Grey", "Yellow Sapphire"),
        NakshatraData("Pushya", "Saturn", "🌸", "93°20' - 106°40'", 8, "Blue", "Blue Sapphire"),
        NakshatraData("Ashlesha", "Mercury", "🐍", "106°40' - 120°00'", 9, "Black", "Emerald"),
        NakshatraData("Magha", "Ketu", "🏠", "120°00' - 133°20'", 10, "Red", "Ruby"),
        NakshatraData("Purva Phalguni", "Venus", "🛏️", "133°20' - 146°40'", 11, "Pink", "Diamond"),
        NakshatraData("Uttara Phalguni", "Sun", "🛏️", "146°40' - 160°00'", 12, "White", "Ruby"),
        NakshatraData("Hasta", "Moon", "✋", "160°00' - 173°20'", 13, "Green", "Pearl"),
        NakshatraData("Chitra", "Mars", "💎", "173°20' - 186°40'", 14, "Red", "Coral"),
        NakshatraData("Swati", "Rahu", "🌱", "186°40' - 200°00'", 15, "Black", "Gomed"),
        NakshatraData("Vishakha", "Jupiter", "🎋", "200°00' - 213°20'", 16, "Yellow", "Yellow Sapphire"),
        NakshatraData("Anuradha", "Saturn", "🏵️", "213°20' - 226°40'", 17, "Red", "Blue Sapphire"),
        NakshatraData("Jyeshtha", "Mercury", "🏠", "226°40' - 240°00'", 18, "Cream", "Emerald"),
        NakshatraData("Mula", "Ketu", "🌿", "240°00' - 253°20'", 19, "Red", "Ruby"),
        NakshatraData("Purva Ashadha", "Venus", "🧹", "253°20' - 266°40'", 20, "Black", "Diamond"),
        NakshatraData("Uttara Ashadha", "Sun", "🏹", "266°40' - 280°00'", 21, "Blue", "Ruby"),
        NakshatraData("Shravana", "Moon", "👂", "280°00' - 293°20'", 22, "White", "Pearl"),
        NakshatraData("Dhanishta", "Mars", "🥁", "293°20' - 306°40'", 23, "Red", "Coral"),
        NakshatraData("Shatabhisha", "Rahu", "🔮", "306°40' - 320°00'", 24, "Blue", "Gomed"),
        NakshatraData("Purva Bhadrapada", "Jupiter", "🔥", "320°00' - 333°20'", 25, "Grey", "Yellow Sapphire"),
        NakshatraData("Uttara Bhadrapada", "Saturn", "🐍", "333°20' - 346°40'", 26, "Blue", "Blue Sapphire"),
        NakshatraData("Revati", "Mercury", "🐟", "346°40' - 360°00'", 27, "White", "Emerald")
    )

    private val RASHIS = listOf(
        RashiData("Mesha", "Aries", "♈", "Fire", "Movable", "Mars", "0° - 30°"),
        RashiData("Vrishabha", "Taurus", "♉", "Earth", "Fixed", "Venus", "30° - 60°"),
        RashiData("Mithuna", "Gemini", "♊", "Air", "Dual", "Mercury", "60° - 90°"),
        RashiData("Karka", "Cancer", "♋", "Water", "Movable", "Moon", "90° - 120°"),
        RashiData("Simha", "Leo", "♌", "Fire", "Fixed", "Sun", "120° - 150°"),
        RashiData("Kanya", "Virgo", "♍", "Earth", "Dual", "Mercury", "150° - 180°"),
        RashiData("Tula", "Libra", "♎", "Air", "Movable", "Venus", "180° - 210°"),
        RashiData("Vrishchika", "Scorpio", "♏", "Water", "Fixed", "Mars", "210° - 240°"),
        RashiData("Dhanu", "Sagittarius", "♐", "Fire", "Dual", "Jupiter", "240° - 270°"),
        RashiData("Makara", "Capricorn", "♑", "Earth", "Movable", "Saturn", "270° - 300°"),
        RashiData("Kumbha", "Aquarius", "♒", "Air", "Fixed", "Saturn", "300° - 330°"),
        RashiData("Meena", "Pisces", "♓", "Water", "Dual", "Jupiter", "330° - 360°")
    )

    private val MUHURTAS = listOf("Kali", "Brahma", "Deva", "Rudra", "Chandra", "Vishnu", "Shiva")

    private val DAY_NAMES = listOf("Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday")
    private val MONTH_NAMES = listOf("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December")

    // Internal data classes
    private data class NakshatraData(
        val name: String, val lord: String, val symbol: String,
        val degrees: String, val luckyNumber: Int, val color: String, val gemstone: String
    )

    private data class RashiData(
        val name: String, val english: String, val symbol: String,
        val element: String, val quality: String, val lord: String, val degrees: String
    )

    // ============================================
    // PUBLIC API
    // ============================================

    /**
     * Calculate complete age and Vedic astrology data
     *
     * @param birthDate Date in YYYY-MM-DD format
     * @param birthTime Time in HH:mm format (24-hour), default "00:00"
     * @return FullResult with all calculations
     */
    fun calculateAge(birthDate: String, birthTime: String = "00:00"): FullResult {
        val birthDateTime = parseDateTime(birthDate, birthTime)
        val now = LocalDateTime.now(ZoneOffset.UTC)

        if (birthDateTime.isAfter(now)) {
            throw IllegalArgumentException("Birth date cannot be in the future")
        }

        val age = calculateAgeComponents(birthDateTime, now)
        val vedic = calculateVedicAstrology(birthDateTime)
        val nextBirthday = getNextBirthday(birthDateTime, now)
        val milestones = calculateMilestones(birthDateTime, now)

        return FullResult(
            age = age,
            vedic = vedic,
            nextBirthday = formatDate(nextBirthday),
            daysUntilBirthday = java.time.Duration.between(now, nextBirthday).toDays(),
            milestones = milestones,
            currentTime = now.format(DateTimeFormatter.ISO_DATE_TIME),
            birthDateTime = birthDateTime.format(DateTimeFormatter.ISO_DATE_TIME)
        )
    }

    /**
     * Calculate only Nakshatra and Rashi
     */
    fun calculateNakshatraAndRashi(birthDate: String, birthTime: String = "00:00"): Pair<Nakshatra, Rashi> {
        val birthDateTime = parseDateTime(birthDate, birthTime)
        val rashi = calculateRashi(birthDateTime)
        val nakshatra = calculateNakshatra(birthDateTime)
        return nakshatra to rashi
    }

    // ============================================
    // PRIVATE CALCULATION METHODS
    // ============================================

    private fun parseDateTime(date: String, time: String): LocalDateTime {
        val formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")
        return LocalDateTime.parse("$date $time", formatter)
            .atZone(ZoneOffset.UTC)
            .toLocalDateTime()
    }

    private fun calculateAgeComponents(birth: LocalDateTime, compare: LocalDateTime): AgeResult {
        val diffMillis = compare.toInstant(ZoneOffset.UTC).toEpochMilli() -
                         birth.toInstant(ZoneOffset.UTC).toEpochMilli()

        var years = compare.year - birth.year
        var months = compare.monthValue - birth.monthValue
        var days = compare.dayOfMonth - birth.dayOfMonth
        var hours = compare.hour - birth.hour
        var minutes = compare.minute - birth.minute
        var seconds = compare.second - birth.second

        if (seconds < 0) { seconds += 60; minutes-- }
        if (minutes < 0) { minutes += 60; hours-- }
        if (hours < 0) { hours += 24; days-- }
        if (days < 0) {
            val prevMonth = compare.minusMonths(1).withDayOfMonth(1).plusMonths(1).minusDays(1)
            days += prevMonth.dayOfMonth
            months--
        }
        if (months < 0) { months += 12; years-- }

        val totalDays = TimeUnit.MILLISECONDS.toDays(diffMillis)
        val totalHours = TimeUnit.MILLISECONDS.toHours(diffMillis)
        val totalMinutes = TimeUnit.MILLISECONDS.toMinutes(diffMillis)
        val totalSeconds = TimeUnit.MILLISECONDS.toSeconds(diffMillis)
        val totalWeeks = totalDays / 7
        val totalMonths = years * 12L + months

        return AgeResult(
            years = years,
            months = months,
            days = days,
            hours = hours,
            minutes = minutes,
            seconds = seconds,
            totalDays = totalDays,
            totalWeeks = totalWeeks,
            totalMonths = totalMonths,
            totalHours = totalHours,
            totalMinutes = totalMinutes,
            totalSeconds = totalSeconds,
            formatted = "$years years, $months months, $days days, ${hours}h ${minutes}m ${seconds}s"
        )
    }

    private fun calculateVedicAstrology(birth: LocalDateTime): VedicAstrology {
        val rashi = calculateRashi(birth)
        val nakshatra = calculateNakshatra(birth)
        val muhurta = MUHURTAS[birth.hour % 7]

        val jd = calculateJulianDay(birth)
        val ayanamsha = calculateAyanamsha(jd)

        return VedicAstrology(
            rashi = rashi,
            nakshatra = nakshatra,
            muhurta = muhurta,
            ayanamsha = (ayanamsha * 10000).roundToInt() / 10000.0,
            birthJulianDay = jd
        )
    }

    private fun calculateRashi(birth: LocalDateTime): Rashi {
        val dayOfYear = getDayOfYear(birth)
        val sunLongitude = (dayOfYear * 360.0 / 365.25) % 360.0

        val jd = calculateJulianDay(birth)
        val ayanamsha = calculateAyanamsha(jd)
        val siderealSun = (sunLongitude - ayanamsha + 360.0) % 360.0

        val rashiIndex = (siderealSun / 30.0).toInt()
        val data = RASHIS[min(rashiIndex, 11)]

        return Rashi(
            name = data.name,
            english = data.english,
            symbol = data.symbol,
            element = data.element,
            quality = data.quality,
            lord = data.lord,
            degrees = data.degrees,
            siderealLongitude = (siderealSun * 10000).roundToInt() / 10000.0
        )
    }

    private fun calculateNakshatra(birth: LocalDateTime): Nakshatra {
        val jd = calculateJulianDay(birth)

        val moonMeanLongitude = calculateMoonMeanLongitude(jd)
        val moonMeanAnomaly = calculateMoonMeanAnomaly(jd)
        val equationOfCenter = calculateMoonEquationOfCenter(moonMeanAnomaly)
        val moonTrueLongitude = (moonMeanLongitude + equationOfCenter) % 360.0

        val ayanamsha = calculateAyanamsha(jd)
        val siderealMoonLongitude = (moonTrueLongitude - ayanamsha + 360.0) % 360.0

        val nakshatraIndex = (siderealMoonLongitude / 13.3333333333).toInt()
        val data = NAKSHATRAS[min(nakshatraIndex, 26)]

        val nakshatraStart = nakshatraIndex * 13.3333333333
        val positionInNakshatra = siderealMoonLongitude - nakshatraStart
        val pada = (positionInNakshatra / 3.3333333333).toInt() + 1

        return Nakshatra(
            name = NAKSHATRAS[min(nakshatraIndex, 26)].name,
            lord = NAKSHATRAS[min(nakshatraIndex, 26)].lord,
            symbol = NAKSHATRAS[min(nakshatraIndex, 26)].symbol,
            degrees = NAKSHATRAS[min(nakshatraIndex, 26)].degrees,
            luckyNumber = NAKSHATRAS[min(nakshatraIndex, 26)].luckyNumber,
            color = NAKSHATRAS[min(nakshatraIndex, 26)].color,
            gemstone = NAKSHATRAS[min(nakshatraIndex, 26)].gemstone,
            pada = min(((siderealMoonLongitude - nakshatraIndex * 13.3333333333) / 3.3333333333).toInt() + 1, 4),
            moonSiderealLongitude = (siderealMoonLongitude * 10000).roundToInt() / 10000.0,
            positionInNakshatra = (NAKSHATRAS[min(nakshatraIndex, 26)].degrees.substringBefore("°").toDoubleOrNull() ?: 0.0)
        )
    }

    // Astronomical calculations (same as JS version)

    private fun calculateJulianDay(date: LocalDateTime): Double {
        val year = date.year
        val month = date.monthValue
        val day = date.dayOfMonth
        val hour = date.hour
        val minute = date.minute
        val second = date.second

        val a = (14 - date.monthValue) / 12
        val y = date.year + 4800 - a
        val m = date.monthValue + 12 * a - 3

        var jd = date.dayOfMonth + (153 * date.monthValue + 2) / 5 + 365 * date.year +
                 date.year / 4 - date.year / 100 + date.year / 400 - 32045

        // This is approximate - for precise calculation use proper Julian Day formula
        val timeFraction = (date.hour + date.minute / 60.0 + date.second / 3600.0) / 24.0

        // Proper calculation:
        val a2 = (14 - date.monthValue) / 12
        val y2 = date.year + 4800 - a2
        val m2 = date.monthValue + 12 * a2 - 3
        val jd = date.dayOfMonth + (153 * m2 + 2) / 5 + 365 * y2 +
                 y2 / 4 - y2 / 100 + y2 / 400 - 32045

        return jd.toDouble() + ((date.hour + date.minute / 60.0 + date.second / 3600.0) / 24.0) - 0.5
    }

    private fun calculateMoonMeanLongitude(jd: Double): Double {
        val T = (jd - 2451545.0) / 36525.0
        val L = (218.3164477 + 481267.88123421 * T - 0.0015786 * T * T +
                 T * T * T / 538841.0 - T * T * T * T / 65194000.0) % 360.0
        return if (L < 0) L + 360.0 else L
    }

    private fun calculateMoonMeanAnomaly(jd: Double): Double {
        val T = (jd - 2451545.0) / 36525.0
        val M = (134.9634114 + 477198.867531 * T + 0.0087414 * T * T +
                 T * T * T / 69699.0 - T * T * T * T / 14712000.0) % 360.0
        return if (M < 0) M + 360.0 else M
    }

    private fun calculateMoonEquationOfCenter(M_degrees: Double): Double {
        val M = M_degrees * Math.PI / 180.0

        val eq = 6.288774 * sin(M) +
                 1.274027 * sin(2 * M) +
                 0.658314 * sin(M - 2 * M) +
                 0.213618 * sin(2 * M) +
                 0.185116 * sin(M + 2 * M) +
                 0.114332 * sin(3 * M) +
                 0.058793 * sin(2 * M - M)

        val eq2 = 0.057212 * sin(2 * M - 2 * 125.083 * Math.PI / 180) +
                  0.05332 * sin(M + 2 * 125.083 * Math.PI / 180) +
                  0.045874 * sin(2 * M - M - 2 * 125.083 * Math.PI / 180) +
                  0.041024 * sin(2 * M + M) +
                  0.034718 * sin(M - 3 * M) +
                  0.030382 * sin(3 * M) +
                  0.015327 * sin(4 * M - 2 * 125.083 * Math.PI / 180) +
                  0.015327 * sin(4 * M) +
                  0.012528 * sin(M - 4 * M) +
                  0.01098 * sin(3 * M - 2 * 125.083 * Math.PI / 180)

        return (eq + eq2) / 3600.0
    }

    private fun calculateAyanamsha(jd: Double): Double {
        val year = 2000.0 + (jd - 2451545.0) / 365.25
        return (23.85 + (year - 2000.0) * 0.01398) % 360.0
    }

    private fun getDayOfYear(date: LocalDateTime): Int {
        val start = date.withDayOfYear(1)
        return java.time.temporal.ChronoUnit.DAYS.between(start, date).toInt() + 1
    }

    private fun getNextBirthday(birth: LocalDateTime, compare: LocalDateTime): java.time.LocalDateTime {
        val thisYearBirthday = compare.withMonth(birth.monthValue)
            .withDayOfMonth(birth.dayOfMonth)
            .withHour(birth.hour)
            .withMinute(birth.minute)
            .withSecond(birth.second)

        val nextYearBirthday = thisYearBirthday.plusYears(1)
        return if (thisYearBirthday.isAfter(java.time.LocalDateTime.now())) thisYearBirthday else nextYearBirthday
    }

    private fun calculateMilestones(birth: LocalDateTime, compare: LocalDateTime): List<Milestone> {
        val milestones = mutableListOf<Milestone>()
        val now = compare

        listOf(100, 1000, 5000, 10000, 15000, 20000, 25000, 30000).forEach { days ->
            val date = birth.plusDays(days.toLong())
            if (date.isAfter(now)) milestones.add(Milestone("days", days, formatDate(date), "${days.toString()} Days"))
        }

        listOf(100, 500, 1000).forEach { weeks ->
            val date = birth.plusWeeks(weeks.toLong())
            if (date.isAfter(now)) milestones.add(Milestone("weeks", weeks, formatDate(date), "$weeks Weeks"))
        }

        listOf(100, 250, 500, 1000).forEach { months ->
            val date = birth.plusMonths(months.toLong())
            if (date.isAfter(now)) milestones.add(Milestone("months", months, formatDate(date), "$months Months"))
        }

        listOf(18, 21, 25, 30, 40, 50, 60, 65, 70, 75, 80, 90, 100).forEach { years ->
            val date = birth.plusYears(years.toLong())
            if (date.isAfter(now)) milestones.add(Milestone("years", years, formatDate(date), "$years Years"))
        }

        return milestones.sortedBy { it.date }.take(10)
    }

    private fun formatDate(date: java.time.LocalDateTime): String {
        val day = DAY_NAMES[date.dayOfWeek.value - 1]
        val month = MONTH_NAMES[date.monthValue - 1]
        return "$day, ${monthNames[date.monthValue - 1]} ${date.dayOfMonth}, ${date.year}"
    }

    // Utility
    private fun sin(x: Double): Double = Math.sin(x)
    private fun min(a: Int, b: Int): Int = if (a < b) a else b
}

// Usage Example:
// fun main() {
//     val calculator = AgeCalculator()
//     val result = calculator.calculateAge("1990-05-15", "14:30")
//     println("Age: ${result.age.formatted}")
//     println("Rashi: ${result.vedic.rashi.name} (${result.vedic.rashi.english})")
//     println("Nakshatra: ${result.vedic.nakshatra.name} (Pada ${result.vedic.nakshatra.pada})")
//     println("Muhurta: ${result.vedic.muhurta}")
// }