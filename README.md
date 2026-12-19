
# ECD Survey Collector

> A lightweight Google Workspace solution for field-level Early Childhood Development survey data collection, consolidation and reporting.

## Overview

ECD Survey Collector is a purpose-built survey collection system for Early Childhood Development (ECD) programs. It enables supervisors to collect survey data from multiple Community Health Workers (CHWs), automatically consolidate submitted records into a structured survey register, and download the consolidated report as a Microsoft Excel file.

The system reduces manual data merging, repetitive spreadsheet formatting and report preparation. It operates entirely within Google Forms, Google Sheets and Google Apps Script.

## Features

- **Individual survey forms** — Create dedicated Google Forms for each CHW with configurable geographical areas, wards and groups.
- **Restricted access** — Use Google's native responder permissions to restrict each form to an authorized Gmail account.
- **Centralized data collection** — Store responses from multiple forms in separate worksheets within a single Google Sheets workbook.
- **Automatic consolidation** — Organize submitted records by group in a structured 23-column survey register.
- **Automatic calculations** — Populate CHW information, generate group-wise serial numbers and calculate children's ages in years, months and days.
- **Excel export** — Download the consolidated survey register as an `.xlsx` file without including individual CHW worksheets.

## How It Works

```text
CHW Forms
    |
    v
Individual Response Worksheets
    |
    v
Consolidated Survey Register
    |
    v
Microsoft Excel Report
```

Whenever a CHW submits a survey record, the consolidated worksheet is automatically refreshed.

Supervisors can also manually refresh the consolidated register and download the latest Excel report directly from the Google Sheets menu.

## Technology

| Technology | Purpose |
|---|---|
| Google Forms | Survey data collection |
| Google Sheets | Data storage and reporting |
| Google Apps Script | Form generation and automation |
| Google Drive API | Microsoft Excel export |

No external server, database, local application or third-party dependency is required for routine operation.

## Project Structure

```text
ECD-Survey-Collector/
├── Code.gs
├── Consolidation.gs
├── Export.gs
├── README.md
└── USER_GUIDE_BN.md
```

| File | Responsibility |
|---|---|
| `Code.gs` | Form creation and response worksheet preparation |
| `Consolidation.gs` | Consolidated worksheet generation |
| `Export.gs` | Supervisor menu and Excel export |

## Documentation

For detailed deployment instructions and supervisor operations, see the [Bangla User Guide — বাংলা ব্যবহার নির্দেশিকা](USER_GUIDE_BN.md).

## Verification

Core system functionality has been tested on live Google services using fictional survey records, including restricted responder access, multiple-form data collection, automatic consolidation and Excel export.

## Developer

**Kazi Rabbi Nur**

Designed and developed to simplify field-level survey data collection and reporting.
