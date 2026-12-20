# Arbeitszeit · Work time

A simple time-tracking app for Android phones, in German and English. It records when you clock in, take breaks, have lunch, return to work and finish the day. At the end of the month it creates an Excel timesheet you can send to your supervisor.

**Open the app:** https://ario-ghs.github.io/worktime/

## Screenshots

| Today | Month | Profile |
|---|---|---|
| <img src="screenshots/today.jpg" width="250" alt="Today screen"> | <img src="screenshots/month.jpg" width="250" alt="Monthly report"> | <img src="screenshots/profile.jpg" width="250" alt="Profile screen"> |

## Features

- **Clock in / out with one tap:** clock in, start break, start lunch, back to work, finish & go home
- **Working hours per weekday:** set start and end time for each weekday (e.g. Mon–Thu 08:00–16:00, Fri 08:00–14:30); daily targets and the weekly total come only from this schedule
- **Float window:** arrive and leave within a window (default 30 min). Flexitime: the daily target must be worked in full inside the window; tolerance: arriving and leaving inside the windows counts as the full day
- **Missing time per day:** arriving after the window, leaving early or too few hours is missing time. Each day is counted on its own
- **Day page and applications:** tap a day to see clock-in/out and all applications below it. Leave applications (vacation, boss approval or sick; from–to or whole day) cover missing time so the day counts in full; overtime applications (from–to, reason) count only when approved by the boss. Status: submitted → approved
- **Monthly grace:** up to 2 h of open missing time per month is not deducted (adjustable); the rest is unpaid
- **Vacation account:** from 1 January, entitlement plus carry-over minus whole days and vacation hours
- **Monthly report:** target for the whole month, counted so far, still to work, unpaid time, approved overtime, sick days and vacation; weekends grey, public holidays red with their name, a red ! for days with open missing time
- **Rules page:** explains in plain German or English how working time is counted, with worked examples; it follows the profile settings automatically
- **Automatic updates:** the app checks for a new version every day from 10:00 and reloads itself when it is not in use
- **Break plan with reminders:** for example 10:00 break (15 min), 12:00 lunch (30 min), 14:00 break (15 min), with a countdown and a "break is over" notice
- **Public holidays** for each German state; Christmas Eve and New Year's Eve shown as a hint
- **Working Time Act checks (ArbZG):** notices for short breaks, more than 10 hours a day and less than 11 hours rest, shown on the day page
- **Reminders:** "forgot to clock out?" in the evening, a prompt to fix the previous day, and a weekly backup reminder
- **Night shifts:** shifts that run past midnight are counted correctly
- **Your company logo:** upload it in Profile; it is shown in the app header and on the Excel and PDF timesheets and stays on your device (a neutral logo is used until then)
- **User profiles:** photo, employee number, position, department, contract and vacation days; several users on one phone, each with their own data
- **Excel and PDF timesheet:** bilingual German/English with company logo, monthly summary, weekly totals, a list of all applications with status, and signature fields, set up for A4 landscape
- **Send to supervisor:** share the PDF directly through email, WhatsApp or any other app. The Excel file is saved to Downloads
- **Backup and restore:** save all data as a file and load it again, for example on a new phone

## Changelog

- **v1.8:** neutral default logo and icons; upload your own company logo in Profile (shown in the header, Excel and PDF; stays on your device); the company name field now starts empty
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
- **Branding:** company logo and colors in the app and the Excel file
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

## Tech

- Single-file HTML/CSS/JavaScript, no framework, no backend
- `localStorage` for data; service worker for offline use; installable PWA
- [xlsx-js-style](https://github.com/gitbrent/xlsx-js-style) for Excel export, [jsPDF](https://github.com/parallax/jsPDF) + AutoTable for PDF
- Rules engine for German working-time law (ArbZG) notices, public holidays per state, night shifts and flexitime windows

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

Released under the [MIT License](LICENSE). A company logo you upload stays on your device and is not part of this repository.

---

Built by **Ario Samani** · [GitHub](https://github.com/ario-ghs) · [LinkedIn](https://www.linkedin.com/in/ario-gholipour-samani)
