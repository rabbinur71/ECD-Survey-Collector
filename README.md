<div align="center">

# ECD Survey Collector

**Simplifying field data collection, consolidation and reporting.**

A lightweight, Google-powered survey automation system for
Early Childhood Development (ECD) programmes.

![Google Sheets](https://img.shields.io/badge/Google%20Sheets-34A853?style=flat-square&logo=googlesheets&logoColor=white)
![Google Forms](https://img.shields.io/badge/Google%20Forms-7248B9?style=flat-square&logo=googleforms&logoColor=white)
![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=flat-square&logo=googleappsscript&logoColor=white)
![Excel Export](https://img.shields.io/badge/Excel-Export-217346?style=flat-square)

[Features](#features) · [How It Works](#how-it-works) · [Getting Started](#getting-started) · [বাংলা ব্যবহার নির্দেশিকা](USER_GUIDE_BN.md)

</div>

---

## Overview

ECD Survey Collector is a purpose-built survey collection and
reporting system designed for Early Childhood Development programmes.

It enables supervisors to assign Community Health Workers (CHWs),
collect field data through individual Google Forms, automatically
consolidate survey records and download structured Excel reports
from a single Google Spreadsheet.

## The Problem It Solves

Field-level survey management often involves maintaining separate
files, distributing survey formats, collecting records from
multiple CHWs and manually preparing consolidated reports.

This creates repetitive administrative work, increases the risk
of reporting errors and consumes valuable time.

ECD Survey Collector simplifies this process by automating the
workflow while keeping the supervisor in control of the data.

## Built with Existing Resources

The system uses familiar Google services instead of introducing
a separate application, database or hosting infrastructure.

- **Google Sheets** — centralized data storage and supervisor workspace.
- **Google Forms** — individual survey forms for CHWs.
- **Google Apps Script** — workflow automation.
- **Google Drive** — access management and Excel file generation.

There is no dedicated server, external database, third-party
automation subscription or software installation required for
routine operations.

The system operates within Google's available free service limits.

## Features

- **Automated CHW assignment:** Create individual survey forms
  directly from the Google Sheets menu.

- **Restricted form access:** Limit form submissions to the
  assigned Gmail account.

- **Configuration-driven survey forms:** Define Upazila,
  Union/Camp, Ward Numbers and Report Groups for each assignment.

- **Individual response worksheets:** Maintain a dedicated
  worksheet for each CHW inside a single spreadsheet.

- **Automatic data consolidation:** Combine survey records
  whenever a CHW submits a response.

- **Structured reporting:** Organize records by Report Group,
  generate serial numbers and calculate children's ages.

- **Supervisor-controlled corrections:** Review and correct
  records in individual CHW worksheets.

- **Excel export:** Download the latest consolidated report
  as a formatted `.xlsx` file.

## How It Works

```mermaid
flowchart TD
    A[Supervisor - Google Sheets] --> B[Assign CHW]
    B --> C[Automatically Create and Restrict Google Form]
    C --> D[Share Survey Form Link with CHW]
    D --> E[CHW Submits Survey Data]
    E --> F[Individual CHW Response Worksheet]
    F --> G[Automatic Consolidation]
    G --> H[Consolidated Report]
    H --> I[Download Excel File]
```

The supervisor manages the entire routine workflow through the
**ECD Survey** menu.

![ECD Survey Menu](guide-images/20-ecd-survey-menu.png)

### CHW Assignment

![CHW Assignment](guide-images/21-chw-assignment-dialog.png)

### Consolidated Report

![Consolidated Report](guide-images/25-consolidated-worksheet.png)

## Project Structure

| File | Purpose |
|---|---|
| `Code.gs` | Survey form creation, CHW assignment and access management |
| `Consolidation.gs` | Data consolidation, organization and report formatting |
| `Export.gs` | Supervisor menu and Excel export |
| `AssignmentDialog.html` | CHW assignment interface |
| `USER_GUIDE_BN.md` | Illustrated setup and operational guide in Bangla |
| `guide-images/` | Screenshots supporting the user guide |

## Getting Started

The system requires a one-time setup in Google Sheets and
Google Apps Script.

Follow the illustrated user guide for installation, configuration,
Google authorization, CHW assignment, survey collection and reporting.

**[সম্পূর্ণ বাংলা ব্যবহার নির্দেশিকা](USER_GUIDE_BN.md)**

After setup, routine operations can be performed directly from
Google Sheets without accessing the Apps Script Editor.

## Data Ownership and Access

Survey forms, response worksheets and generated reports are
maintained within the Google Account used to set up the system.

CHWs receive their assigned Survey Form links without requiring
access to the central spreadsheet.

The deploying organization remains responsible for account security,
beneficiary data protection and appropriate access management.

## Verification

The core workflow has been tested on the live Google platform,
including fresh deployment, restricted form access, verified
email collection, multiple CHW assignments, automatic data
consolidation and Excel export.

Operation remains subject to Google's service limits, permissions
and platform changes. Verified email collection currently relies
on an undocumented Apps Script method that was successfully tested
on the live platform.

Production-scale capacity has not yet been verified.

---

## Developer

**Kazi Rabbi Nur**

**Contact:** [kazirabbinur@gmail.com](mailto:kazirabbinur@gmail.com)

---

<div align="center">

**Less manual work. Better organized data. Simpler reporting.**

</div>