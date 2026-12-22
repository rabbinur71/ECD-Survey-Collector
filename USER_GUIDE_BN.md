# ECD Survey Collector — ব্যবহার নির্দেশিকা

এই নির্দেশিকায় ECD Survey Collector সেটআপ করা থেকে শুরু করে CHW-দের Survey Form প্রদান, তথ্য সংগ্রহ, তথ্য যাচাই এবং Excel Report ডাউনলোড করার সম্পূর্ণ প্রক্রিয়া ধাপে ধাপে দেখানো হয়েছে।

## প্রথম পর্ব: System Setup

এই পর্বের কাজগুলো শুরুতে একবারই করতে হবে।

### ধাপ ১: নতুন Google Spreadsheet তৈরি

১. যে Google Account ব্যবহার করে পুরো কার্যক্রম পরিচালনা করবেন, সেই Account-এ Sign in করুন।

২. https://sheets.google.com ঠিকানায় প্রবেশ করুন।

৩. নিচের ছবিতে দেখানো `Blank spreadsheet` অপশনে ক্লিক করুন।

![নতুন Google Spreadsheet তৈরি](guide-images/01-create-spreadsheet.png)

৪. নতুন Spreadsheet তৈরি হলে উপরের বাম পাশে
`Untitled spreadsheet` লেখা অংশে ক্লিক করে
Spreadsheet-এর নাম দিন `ECD Child Survey`.
আপনি চাইলে আপনার প্রকল্পের সঙ্গে সামঞ্জস্য রেখে
অন্য নামও দিতে পারেন।

![Spreadsheet-এর নাম পরিবর্তন](guide-images/02-rename-spreadsheet.png)

এই Spreadsheet-এই সকল CHW-এর সংগৃহীত তথ্য আলাদা
Worksheet-এ জমা হবে এবং সব তথ্য একত্রিত করে
Consolidated Report তৈরি করা হবে।

### ধাপ ২: Apps Script Project তৈরি

১. Google Sheets-এর উপরের Menu Bar থেকে `Extensions`-এ
ক্লিক করুন এবং `Apps Script` নির্বাচন করুন।

![Apps Script চালু করা](guide-images/03-open-apps-script.png)

২. Browser-এর নতুন Tab-এ Apps Script Editor চালু হবে।
এখানে `Untitled project` নামে একটি নতুন Project এবং
`Code.gs` নামে একটি File দেখতে পাবেন।

![নতুন Apps Script Project](guide-images/04-fresh-apps-script-screen.png)

৩. উপরের `Untitled project` লেখায় ক্লিক করে
Project-এর নাম দিন `ECD Survey Collector`, এবং `Rename` করুন।

![Apps Script Project-এর নাম পরিবর্তন](guide-images/05-rename-apps-script-project.png)

### ধাপ ৩: প্রয়োজনীয় Source Code যুক্ত করা

ECD Survey Collector-এর GitHub Repository থেকে
প্রয়োজনীয় Source Code সংগ্রহ করুন।

![correct github repository ](guide-images/06-github-repository-for-codes.png)

https://github.com/rabbinur71/ECD-Survey-Collector

#### ৩.১. Code.gs

১. উপরের GitHub Repository থেকে `Code.gs` File-এর সম্পূর্ণ Code Copy করুন।

২. Apps Script Editor-এ থাকা `Code.gs` File-এর
আগের Code মুছে দিয়ে Copy করা Code Paste করুন।

৩. `Ctrl + S` চেপে Save করুন।

![Code.gs যুক্ত করা](guide-images/07-add-code-gs.png)

এই Code-এর মাধ্যমে CHW-এর জন্য নির্ধারিত তথ্য অনুযায়ী
Survey Form তৈরি, Gmail Account-এর ভিত্তিতে Form ব্যবহারের
অনুমতি নির্ধারণ এবং আলাদা Response Worksheet তৈরি করা হবে।

#### ৩.২. Consolidation.gs

১. Apps Script Editor-এর বাম পাশে `Files`-এর পাশে থাকা
`+` আইকনে ক্লিক করে `Script` নির্বাচন করুন।

২. নতুন File-এর নাম দিন `Consolidation`.
Apps Script স্বয়ংক্রিয়ভাবে `.gs` Extension যুক্ত করবে।

৩. GitHub Repository থেকে `Consolidation.gs` File-এর সম্পূর্ণ Code
Copy করে Apps Script এ নতুন তৈরি `Consolidation.gs` File-এ Paste করুন এবং `Ctrl + S` চেপে Save করুন।।

![Consolidation.gs যুক্ত করা](guide-images/08-add-consolidation-gs.png)

এই Code সকল CHW-এর সংগৃহীত তথ্য একত্রিত করে
নির্ধারিত Format অনুযায়ী Consolidated Worksheet-এ সাজাবে।
শিশুর জন্মতারিখ থেকে বয়স হিসাব করা এবং Report এ Group
অনুযায়ী তথ্য সাজানোর কাজও এই Code করবে।

#### ৩.৩. Export.gs

১. আগের মতো `Files`-এর পাশে থাকা `+` আইকনে ক্লিক
করে `Script` নির্বাচন করুন।

২. নতুন File-এর নাম দিন `Export`.

৩. GitHub Repository থেকে `Export.gs` File-এর সম্পূর্ণ Code
Copy করে Apps Script এ নতুন তৈরি `Export.gs` File-এ Paste করুন এবং `Ctrl + S` চেপে Save করুন।

![Export.gs যুক্ত করা](guide-images/09-add-export-gs.png)

এই Code `ECD Child Survey` Google Sheets-এর Menu Bar-এ `ECD Survey`
নামে একটি নতুন Menu তৈরি করবে। Supervisor এই Menu
ব্যবহার করে CHW Assign করতে, Consolidated Worksheet
Refresh করতে এবং Excel Report ডাউনলোড করতে পারবেন।

#### ৩.৪. AssignmentDialog.html

১. `Files`-এর পাশে থাকা `+` আইকনে ক্লিক করে
`HTML` নির্বাচন করুন।

২. নতুন File-এর নাম দিন `AssignmentDialog`.

৩. GitHub Repository থেকে `AssignmentDialog.html` File-এর
সম্পূর্ণ Code Copy করে Apps Script এ নতুন তৈরি
`AssignmentDialog.html` File-এ Paste করুন এবং
`Ctrl + S` চেপে Save করুন।

![AssignmentDialog.html যুক্ত করা](guide-images/10-add-assignment-dialog.png)

এই File-এর মাধ্যমে CHW Assignment-এর Interface তৈরি হবে।
Supervisor এই Interface ব্যবহার করে CHW-এর নাম, Gmail Address,
Mobile Number, Upazila, Union/Camp, Ward Number এবং Report Group
নির্ধারণ করে Survey Form তৈরি করতে পারবেন।

### ধাপ ৪: Project Settings নির্ধারণ

১. Apps Script Editor-এর বাম পাশে থাকা Gear আইকনে
ক্লিক করে `Project Settings`-এ প্রবেশ করুন।

২. `General settings` অংশে নিচের Settings নিশ্চিত করুন:

- **Time zone:** (GMT+06:00) Bangladesh Standard Time – Dhaka
- **Log uncaught exceptions to cloud logs:** Checked
- **Enable Chrome V8 runtime:** Checked

৩. `Google Cloud Platform (GCP) project` অংশে
`Default` অপরিবর্তিত রাখুন।

![Project Settings নির্ধারণ](guide-images/11-project-settings.png)

### ধাপ ৫: Drive API যুক্ত করা

CHW-এর নির্ধারিত Gmail Account-কে Survey Form ব্যবহারের
অনুমতি প্রদান এবং Consolidated Report Excel File হিসেবে
ডাউনলোড করার জন্য Drive API যুক্ত করতে হবে।

১. Apps Script Editor-এ ফিরে আসুন। বাম পাশে `Services`-এর
পাশে থাকা `+` আইকনে ক্লিক করুন।

![Google Service যুক্ত করা](guide-images/12-add-google-service.png)

২. `Add a service` Window-তে নিচের দিকে Scroll করে
`Drive API` নির্বাচন করুন।

৩. নিচের Configuration নিশ্চিত করুন:

- **Version:** `v3`
- **Identifier:** `Drive`

![Drive API Configuration](guide-images/13-configure-drive-api.png)

৪. `Add` Button-এ ক্লিক করুন এবং `Ctrl + S` চেপে Save করুন।

৫. Apps Script Editor-এর বাম পাশে `Services`-এর নিচে
`Drive` দেখা গেলে বুঝতে হবে Drive API সফলভাবে যুক্ত হয়েছে।

![Drive API যুক্ত হওয়ার পর](guide-images/14-drive-api-added.png)

### ধাপ ৬: Automatic Consolidation-এর জন্য Trigger তৈরি

CHW যখন Survey Form Submit করবেন, তখন সংগৃহীত তথ্য যেন
স্বয়ংক্রিয়ভাবে Consolidated Worksheet-এ যুক্ত হয়, সেজন্য
একটি Trigger তৈরি করতে হবে।

১. Apps Script Editor-এর বাম পাশে থাকা `Triggers`
(ঘড়ির আইকন)-এ ক্লিক করুন।

২. নিচের ডান পাশে থাকা `Add Trigger` Button-এ ক্লিক করুন।

![নতুন Trigger তৈরি](guide-images/15-add-trigger.png)

৩. নিচের Table অনুযায়ী Trigger-এর Settings নির্ধারণ করুন।

| Setting | Selection |
|---|---|
| Choose which function to run | `refreshConsolidatedSheet` |
| Choose which deployment should run | `Head` |
| Select event source | `From spreadsheet` |
| Select event type | `On form submit` |
| Failure notification settings | `Notify me daily` |

![Trigger Configuration](guide-images/16-configure-trigger.png)

৪. `Save` Button-এ ক্লিক করুন।

#### Google Authorization

প্রথমবার Trigger তৈরি করার সময় Google Account থেকে
প্রয়োজনীয় Permission দেওয়ার জন্য একটি Window আসতে পারে।

Google এই Apps Script Project-কে আনুষ্ঠানিকভাবে Verify
করেনি বলে একটি Warning দেখাতে পারে।

![Google Authorization Warning](guide-images/17-google-permission-01.png)

৫. Project-এর নাম, Google Account এবং ব্যবহৃত Source Code
যাচাই করুন। নিজের তৈরি ও যাচাই করা Project হলে
`Go to ECD Survey Collector (unsafe)` অপশনে ক্লিক করুন।

**বিশেষ দ্রষ্টব্য:** এই অপশনে ক্লিক করার সময় Outlook বা
অন্য কোনো Email Application চালু হলে সেটি বন্ধ করুন।
Authorization Window-তে ফিরে এসে Keyboard-এর `Tab`
Key ব্যবহার করে সঠিক অপশনটি Select করুন এবং `Enter` চাপুন।

৬. পরবর্তী Window-তে Google Account-এর যেসব Permission
চাওয়া হয়েছে, সেগুলো পর্যালোচনা করুন। System পরিচালনার জন্য
প্রয়োজনীয় Permission প্রদান করে `Continue` Button-এ ক্লিক করুন।

![Google Account Permission প্রদান](guide-images/18-google-permission-02.png)

৭. Permission প্রদান সম্পন্ন হলে `Triggers` Page-এ ফিরে আসুন।
নিচের ছবির মতো Trigger দেখা গেলে বুঝতে হবে Trigger
সফলভাবে তৈরি হয়েছে।

![Trigger সফলভাবে তৈরি হয়েছে](guide-images/19-trigger-added.png)

এই একটি Trigger-ই সকল CHW-এর Survey Form থেকে আসা
তথ্য Consolidated Worksheet-এ স্বয়ংক্রিয়ভাবে সাজানোর জন্য
ব্যবহৃত হবে। প্রতিটি CHW-এর জন্য আলাদা Trigger তৈরি করতে হবে না।

### ধাপ ৭: ECD Survey Menu চালু করা

১. `ECD Child Survey` Google Spreadsheet-এ ফিরে আসুন।

২. Browser-এর Page Refresh করুন।

৩. Google Sheets-এর Menu Bar-এ `Help`-এর পাশে
`ECD Survey` নামে একটি নতুন Menu দেখতে পাবেন।

![ECD Survey Menu](guide-images/20-ecd-survey-menu.png)

এই Menu-তে তিনটি Option রয়েছে:

| Option | কাজ |
|---|---|
| Assign CHW | নতুন CHW Assign করা ও Survey Form তৈরি করা। |
| Refresh Consolidated | সকল CHW-এর সংগৃহীত তথ্য একত্রিত করে Consolidated Worksheet হালনাগাদ করা। |
| Download Consolidated Excel | Consolidated Report Excel File হিসেবে ডাউনলোড করা। |

এর মাধ্যমে System Setup সম্পন্ন হলো। Apps Script থেকে
আলাদাভাবে `Deploy` করার প্রয়োজন নেই।

এখন থেকে Supervisor দৈনন্দিন কার্যক্রম পরিচালনার জন্য
সরাসরি `ECD Child Survey` Google Spreadsheet ব্যবহার করবেন।

## দ্বিতীয় পর্ব: Supervisor-এর কার্যক্রম

System Setup সম্পন্ন হওয়ার পর Supervisor-কে নিয়মিত কাজের
জন্য Apps Script Editor-এ প্রবেশ করতে হবে না।
Google Sheets-এর `ECD Survey` Menu থেকেই কার্যক্রম
পরিচালনা করা যাবে।

### ধাপ ১: CHW Assign করা

১. `ECD Child Survey` Google Spreadsheet খুলুন।

২. Menu Bar থেকে `ECD Survey`-এ ক্লিক করে
`Assign CHW` নির্বাচন করুন।

৩. নিচের ছবির মতো `CHW Assignment` Window আসবে।

![CHW Assignment Window](guide-images/21-chw-assignment-dialog.png)

৪. নির্ধারিত Field-গুলোতে CHW-এর প্রয়োজনীয় তথ্য প্রদান করুন।

| Field | যে তথ্য প্রদান করবেন |
|---|---|
| CHW Name | CHW-এর পূর্ণ নাম |
| Gmail Address | CHW যে Gmail Account ব্যবহার করে Survey Form পূরণ করবেন |
| Mobile Number | CHW-এর মোবাইল নম্বর |
| Upazila | নির্ধারিত উপজেলার নাম |
| Union / Camp | নির্ধারিত Union বা Camp-এর নাম |
| Ward Numbers | নির্ধারিত ওয়ার্ড নম্বর |
| Report Groups | Consolidated Report-এ তথ্য যে Group অনুযায়ী সাজানো হবে, তার নাম |

একাধিক Upazila, Union, Camp, Ward Number বা Report Group
থাকলে প্রতিটি আলাদা লাইনে লিখুন। একটি মাত্র থাকলে
একটি লাইনে লিখলেই হবে।

Supervisor-এর নির্ধারণ করে দেওয়া এই তথ্যগুলো Survey Form-এ
Dropdown Option হিসেবে থাকবে। CHW সেখান থেকে প্রয়োজন
অনুযায়ী নির্বাচন করবেন।

**গুরুত্বপূর্ণ:** Gmail Address সঠিকভাবে লিখতে হবে।
নির্ধারিত Gmail Account ছাড়া অন্য Account ব্যবহার করে
CHW-এর Survey Form পূরণ করা যাবে না।

৫. নিচের ছবিতে উদাহরণ হিসেবে একজন CHW-এর তথ্য
পূরণ করে দেখানো হয়েছে।

![CHW Assignment-এর তথ্য পূরণ](guide-images/22-chw-assignment-details.png)

৬. সকল তথ্য যাচাই করে `Create Assignment` Button-এ
ক্লিক করুন এবং কাজটি সম্পন্ন হওয়া পর্যন্ত অপেক্ষা করুন।

এই সময়ে System স্বয়ংক্রিয়ভাবে:

- সংশ্লিষ্ট CHW-এর জন্য একটি Google Form তৈরি করবে।
- নির্ধারিত Gmail Account-কে Form ব্যবহারের অনুমতি প্রদান করবে।
- Google Form Publish করবে।
- CHW-এর সংগৃহীত তথ্য জমা হওয়ার জন্য আলাদা Worksheet তৈরি করবে।
- CHW-এর জন্য Survey Form Link প্রদান করবে।

৭. Assignment সফলভাবে সম্পন্ন হলে নিচের ছবির মতো
`Assignment Created` Message দেখতে পাবেন।

![CHW Assignment সম্পন্ন](guide-images/23-chw-assignment-created.png)

৮. `Copy Link` Button-এ ক্লিক করে Survey Form Link Copy
করুন এবং সংশ্লিষ্ট CHW-কে পাঠিয়ে দিন। ভবিষ্যতে প্রয়োজনের
জন্য Link-টি সংরক্ষণ করে রাখুন।

৯. আরও একজন CHW Assign করতে চাইলে `Assign Another CHW`
Button-এ ক্লিক করুন। অন্যথায় `Close` Button-এ ক্লিক করুন।

প্রতিটি CHW-এর জন্য এভাবেই আলাদাভাবে Assignment তৈরি করতে হবে।
Supervisor-কে Google Form-এর Sharing Settings বা Publishing
Settings আলাদাভাবে নির্ধারণ করতে হবে না।

## তৃতীয় পর্ব: CHW-এর তথ্য সংগ্রহ কার্যক্রম

### ধাপ ১: Survey Form ব্যবহার

১. Supervisor-এর কাছ থেকে পাওয়া Survey Form Link
Mobile বা Computer-এর Browser-এ খুলুন।

২. Supervisor যে Gmail Account নির্ধারণ করে দিয়েছেন,
সেই Account দিয়ে Sign in করুন।

৩. Form-এর উপরে নিজের নাম এবং Gmail Address সঠিক
আছে কি না, তা যাচাই করুন।

![CHW Survey Form](guide-images/24-chw-survey-form.png)

৪. `Email` অংশে প্রদর্শিত Checkbox-এ Tick দিন।
এর মাধ্যমে Google স্বয়ংক্রিয়ভাবে আপনার Gmail Address
সংগৃহীত তথ্যের সঙ্গে সংরক্ষণ করবে। আলাদাভাবে Gmail Address
লেখার প্রয়োজন নেই।

৫. Survey Form-এর প্রয়োজনীয় তথ্য পূরণ করুন।
Upazila, Union/Camp, Ward Number এবং Group-এর ক্ষেত্রে
Dropdown থেকে সঠিক Option নির্বাচন করুন।

৬. তারিখ সংক্রান্ত তথ্য প্রদানের জন্য Calendar ব্যবহার করুন।
Browser-এর Language Settings অনুযায়ী Form-এ তারিখের
Format ভিন্নভাবে প্রদর্শিত হতে পারে। তবে Worksheet এবং
Consolidated Report-এ তারিখ `dd/mm/yyyy` Format-এ
সংরক্ষণ ও প্রদর্শন করা হবে।

৭. সকল তথ্য পূরণ করার পর তথ্যগুলো সঠিক আছে কি না
যাচাই করুন এবং `Submit` Button-এ ক্লিক করুন।

৮. Form Submit সম্পন্ন হলে সংগৃহীত তথ্য স্বয়ংক্রিয়ভাবে
সংশ্লিষ্ট CHW-এর Response Worksheet-এ জমা হবে।

৯. পরবর্তী তথ্য সংগ্রহের জন্য একই Survey Form Link
ব্যবহার করুন। প্রতিবার নতুন Survey Form Link নেওয়ার
প্রয়োজন নেই।

## চতুর্থ পর্ব: সংগৃহীত তথ্য যাচাই ও ব্যবস্থাপনা

### ধাপ ১: সংগৃহীত তথ্য দেখা

CHW-দের সংগৃহীত তথ্য দেখার জন্য Supervisor
`ECD Child Survey` Google Spreadsheet খুলবেন।

Spreadsheet-এর নিচে প্রতিটি CHW-এর নামে আলাদা Worksheet
দেখতে পাবেন। সংশ্লিষ্ট Worksheet-এ ক্লিক করে সেই CHW-এর
সংগৃহীত সকল তথ্য দেখা যাবে।

সকল CHW-এর সংগৃহীত তথ্য একসঙ্গে দেখতে
`Consolidated` Worksheet-এ ক্লিক করুন।

![Consolidated Worksheet](guide-images/25-consolidated-worksheet.png)

Consolidated Worksheet-এ System স্বয়ংক্রিয়ভাবে:

- সকল CHW-এর সংগৃহীত তথ্য একত্রিত করবে।
- CHW-এর নাম ও মোবাইল নম্বর যুক্ত করবে।
- নির্ধারিত Report Group অনুযায়ী তথ্য সাজাবে।
- প্রতিটি Group-এর Serial Number নির্ধারণ করবে।
- শিশুর জন্মতারিখ থেকে বয়স হিসাব করবে।

### ধাপ ২: সংগৃহীত তথ্য সংশোধন

সংগৃহীত তথ্যে কোনো ভুল থাকলে সংশ্লিষ্ট CHW-এর
Worksheet-এ গিয়ে তথ্য সংশোধন করুন।

এরপর Menu Bar থেকে `ECD Survey`-এ ক্লিক করে
`Refresh Consolidated` নির্বাচন করুন।

সংশোধিত তথ্য অনুযায়ী Consolidated Worksheet হালনাগাদ হবে।

**গুরুত্বপূর্ণ:** সরাসরি Consolidated Worksheet-এ তথ্য
সংশোধন করবেন না। পরবর্তী Refresh-এর সময় সেই পরিবর্তন
মুছে যেতে পারে।

### ধাপ ৩: Consolidated Report Excel File হিসেবে ডাউনলোড

১. `ECD Child Survey` Google Spreadsheet-এর Menu Bar
থেকে `ECD Survey`-এ ক্লিক করুন।

২. `Download Consolidated Excel` নির্বাচন করুন এবং
Excel File তৈরি হওয়া পর্যন্ত অপেক্ষা করুন।

৩. Excel File তৈরি হলে নিচের ছবির মতো একটি Window আসবে।

![Consolidated Excel ডাউনলোড](guide-images/26-download-consolidated-excel.png)

৪. `Download Excel` Button-এ ক্লিক করুন।
Excel File আপনার Device-এ ডাউনলোড হবে।

ডাউনলোড করার আগে System স্বয়ংক্রিয়ভাবে Consolidated
Worksheet হালনাগাদ করে নেবে। তাই আলাদাভাবে Refresh
করার প্রয়োজন নেই।

ডাউনলোড করা Excel File-এ শুধুমাত্র Consolidated Worksheet
থাকবে। পৃথক CHW-এর Worksheet এতে অন্তর্ভুক্ত হবে না।

প্রয়োজন অনুযায়ী যেকোনো সময় এই পদ্ধতিতে সর্বশেষ
Consolidated Report ডাউনলোড করতে পারবেন।