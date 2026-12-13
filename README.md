# Arbeitszeit · Work time

A simple time-tracking app for Android phones, in German and English. It records when you clock in, take breaks, have lunch, return to work and finish the day. At the end of the month it creates an Excel timesheet you can send to your supervisor.

**Open the app:** https://ario-ghs.github.io/worktime/

## Screenshots

| Today | Month | Profile |
|---|---|---|
| <img src="screenshots/today.jpg" width="250" alt="Today screen"> | <img src="screenshots/month.jpg" width="250" alt="Monthly report"> | <img src="screenshots/profile.jpg" width="250" alt="Profile screen"> |

## Features

- **Clock in / out with one tap:** clock in, start break, start lunch, back to work, finish & go home
- **Daily total:** counted working time and real time at work, shown live and when you finish the day
- **Fixed hours with tolerance (GST):** set start and end time for each weekday (e.g. Mon–Thu 08:00–16:00, Fri 08:00–14:30); the daily target, overtime start and weekly total follow this schedule and a daily tolerance (± minutes). Arriving or leaving inside the tolerance counts as the fixed time; later arrival or earlier leaving is collected, and up to a monthly allowance (e.g. 60 min) nothing is deducted. Overtime counts from the end time once you stay longer than a set number of minutes (e.g. 30). The report header shows the hours, tolerance, overtime rule and the month's lateness, and each day lists late arrival, early leaving or overtime automatically
- **Counting rules (GST, alternative):** breaks are not deducted from working time, and a day is counted as the daily target (8 h) unless you stayed more than 1 hour longer; the real time is always shown next to it. Both rules can be switched off in the profile
- **Daily note:** a note field on the Today screen, for example the reason for overtime; it appears in the monthly report, Excel and PDF
- **Rules page:** a "Rules" tab explains in plain German or English how working time is counted (daily target, breaks, rounding, absences, overtime balance, Working Time Act notices), with worked examples; it follows the profile settings automatically
- **Automatic updates:** the app checks for a new version every day from 10:00 and reloads itself when it is not in use; the version is shown on the Today screen and in the profile
- **Break plan with reminders:** for example 10:00 break (15 min), 12:00 lunch (30 min), 14:00 break (15 min), with a countdown and a "break is over" notice
- **Overtime:** target hours from your contract, daily difference and running overtime balance
- **Absences:** vacation, sick days, time off in lieu, and public holidays for each German state
- **Working Time Act checks (ArbZG):** warnings for short breaks, more than 10 hours a day and less than 11 hours rest
- **Reminders:** "forgot to clock out?" in the evening, a prompt to fix the previous day, and a weekly backup reminder
- **Night shifts:** shifts that run past midnight are counted correctly
- **User profiles:** photo, employee number, position, department, contract type, weekly hours, working days and vacation days; several users on one phone, each with their own data
- **Monthly report:** weekly totals, missing days highlighted, vacation and sick-day counts
- **Excel export:** bilingual German/English timesheet with company logo, employee and contract details, monthly summary, weekly totals and signature fields, set up for printing on A4 landscape
- **PDF timesheet:** the same report as a one-page A4 PDF with logo, summary, weekly totals and signature fields
- **Send to supervisor:** share the PDF directly through email, WhatsApp or any other app. The Excel file is saved to Downloads and can be attached from there
- **Backup and restore:** save all data as a file and load it again, for example on a new phone

## Changelog

- **v1.7:** new rules: each day counted on its own; float window for arriving and leaving (default 30 min, flexitime or tolerance); missing time (late, left early, too short) is covered on the day with vacation hours, boss approval (with reason) or sick time, otherwise it is unpaid (a monthly grace of 2 h for open missing time from arriving/leaving is shown only in the monthly report, Excel and PDF; adjustable in the profile); overtime only counts through a request (from–to, reason) approved by the boss; tapping a day opens a day page with clock-in/out and its applications; leave (vacation / boss approval / sick, part of the day or whole day) and overtime are separate application forms with status submitted / approved; new whole-day types "Off with boss approval" and "Unpaid" (time off in lieu removed); overtime account and monthly lateness allowance removed; monthly report: target whole month, counted so far, still to work, open missing time, approved overtime, sick, vacation this month and vacation account from 1 January (days + hours); PDF/Excel get a separate list of approvals for the boss to sign; Rules page rewritten; the average daily target from contract hours (e.g. 7:42) and the rounding option are removed – targets come only from the working hours per weekday
- **v1.6:** optional: early arrival (more than the set minutes before start) counts as overtime; choice of weekly target in Profile → Calculation: from the schedule (e.g. 38:30 h, each day with its own target) or from the contract (e.g. 40 h, 8:00 per working day); clearer wording: "Target" (Sollzeit), "Over-/undertime" (Mehr-/Minusstunden) and "Overtime account" (Überstundenkonto) replace "Difference" and "Balance", with a short explanation in the month view; the Today screen shows target today, counted today and this week's progress; actual time column also on phones; holidays no longer show 0:00; tidier profile checkboxes; font bundled for offline use
- **v1.5.1:** Rules page: corrected the explanation of public holidays (no target on a holiday, work on a holiday counts as overtime) and of vacation/sick days (count the day's own target)
- **v1.5:** working hours per weekday (e.g. Friday or Wednesday until 14:30); daily target, overtime start and weekly total are calculated from the schedule and shown in the profile, Rules page and Excel/PDF header
- **v1.4:** fixed working hours with daily tolerance (± min), monthly lateness allowance and overtime threshold; counted times, lateness and overtime shown on the Today screen, in the month table, the Rules page and the Excel/PDF timesheet
- **v1.3:** new "Rules" tab that explains the counting rules with examples and describes the columns of the monthly report
- **v1.2:** breaks are no longer deducted; days are counted as 8 h unless more than 1 h extra was worked; real time shown next to counted time (Today, Month, Excel, PDF); note field on the Today screen with a reminder to give a reason for overtime; daily automatic update check at 10:00 with version display and a "check for updates now" button
- **v1.1:** week headers now sit above their days, "forgot to clock out?" reminder only for shifts that started earlier, wider break-plan fields, fixed avatar initials, screenshots in README
- **v1.0:** MIT License added, unused Excel library removed, first official release
- **New address:** repository renamed to `worktime`, app moved to https://ario-ghs.github.io/worktime/
- **PDF sharing:** "Send to supervisor" now shares a PDF timesheet; new "Download PDF" button
- **Profiles and more:** user profiles with photo and contract, overtime, absences and holidays, ArbZG warnings, reminders, weekly totals, night shifts, backup reminder
- **Branding:** GST logo and colors in the app and the Excel file
- **First version:** clock in/out, break plan, daily total, monthly Excel export

## Install on Android

1. Open the link above in **Chrome**.
2. Tap the three-dot menu, then **Install app** (or **Add to Home screen**).
3. Open the app from its icon, create your user and fill in your profile.
4. Tap **Turn on notifications** on the Today screen to get break reminders.

## Your data

All data is stored **only on your phone**. Nothing is sent to a server, and nothing is saved in this repository.

- Data is deleted if you uninstall the app or clear Chrome's site data.
- Save a backup regularly (**Month → Save backup**) and keep your monthly Excel files.

## Limitations

- Notifications work while the app is open or was recently used. Android does not let web apps send scheduled notifications when they are fully closed. For guaranteed reminders, also set alarms in the phone's Clock app.
- Android only lets web apps share certain file types (such as PDF) through the share menu, not Excel files. That is why the app shares a PDF and saves the Excel file to Downloads.
- The Working Time Act warnings are a guide only and are not legal advice.

## Files

| File | Purpose |
|---|---|
| `index.html` | The app |
| `manifest.json` | Makes the app installable |
| `sw.js` | Offline support |
| `xlsx.min.js` | Excel export library ([xlsx-js-style](https://github.com/gitbrent/xlsx-js-style), Apache-2.0) |
| `jspdf.umd.min.js`, `jspdf.plugin.autotable.min.js` | PDF export libraries ([jsPDF](https://github.com/parallax/jsPDF), [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable), MIT) |
| `icon-192.png`, `icon-512.png` | App icons |
| `logo.png` | Company logo |
| `screenshots/` | Screenshots for this README |

## License

Released under the [MIT License](LICENSE). The GST logo belongs to its owner and is not covered by this license.
