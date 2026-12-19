
# ECD Survey Collector — ব্যবহার নির্দেশিকা

## ১. এই System সম্পর্কে

ECD Survey Collector তৈরি করা হয়েছে মাঠপর্যায়ে ECD Survey পরিচালনা, তথ্য সংগ্রহ এবং Report তৈরির কাজ সহজ করার জন্য।

এই System ব্যবহার করে একজন Supervisor একাধিক CHW-এর জন্য আলাদা Google Form তৈরি করতে পারবেন। প্রত্যেক CHW তার জন্য নির্ধারিত Google Form ব্যবহার করে তথ্য জমা দেবেন। জমা দেওয়া তথ্য স্বয়ংক্রিয়ভাবে একটি Google Sheets Workbook-এ সংরক্ষিত হবে।

সব CHW-এর তথ্য নিয়ে একটি Consolidated Worksheet স্বয়ংক্রিয়ভাবে তৈরি হবে। প্রয়োজন অনুযায়ী Supervisor সেটি Microsoft Excel File হিসেবে Download করতে পারবেন।

## ২. যা প্রয়োজন

- একটি Google Account, যা System পরিচালনার জন্য ব্যবহার করা হবে।
- প্রত্যেক CHW-এর নিজস্ব Gmail Account.
- Internet সংযোগ এবং একটি Web Browser.
- Project-এর নিচের তিনটি Script File:

  - `Code.gs`
  - `Consolidation.gs`
  - `Export.gs`

Supervisor এবং CHW-দের নিয়মিত কাজের জন্য আলাদা Software Install করার প্রয়োজন নেই।

## ৩. প্রথমবার System Setup

এই অংশের কাজগুলো একটি নতুন Deployment-এর জন্য একবার করতে হবে।

### ৩.১. Google Sheets Workbook তৈরি

1. System পরিচালনার জন্য নির্ধারিত Google Account-এ Sign in করুন।
2. [Google Sheets](https://sheets.google.com) খুলুন।
3. একটি নতুন Blank Spreadsheet তৈরি করুন।
4. এলাকার নাম অনুযায়ী Workbook-এর একটি নাম দিন।

উদাহরণ:

`ECD Child Survey - Kutubdia`

### ৩.২. Google Apps Script Setup

1. Google Sheets-এর Menu থেকে `Extensions → Apps Script` নির্বাচন করুন।
2. Apps Script Project-এর একটি নাম দিন।
3. বিদ্যমান `Code.gs` File-এর সব লেখা মুছে Project-এর `Code.gs` File-এর সম্পূর্ণ Code সেখানে Paste করুন।
4. Files-এর পাশে থাকা `+` Button থেকে `Script` নির্বাচন করুন।
5. নতুন Script-এর নাম `Consolidation` দিন এবং `Consolidation.gs` File-এর Code সেখানে Paste করুন।
6. একইভাবে `Export` নামে আরেকটি Script তৈরি করে `Export.gs` File-এর Code Paste করুন।
7. সবগুলো File Save করুন।

### ৩.৩. Google Drive API চালু করা

Excel File তৈরির জন্য Google Drive API চালু করতে হবে।

1. Apps Script Editor-এর বাম পাশে `Services` খুঁজে বের করুন।
2. Services-এর পাশে থাকা `+` Button-এ Click করুন।
3. List থেকে `Drive API` নির্বাচন করুন।
4. Version হিসেবে `v3` এবং Identifier হিসেবে `Drive` রাখুন।
5. `Add` Button-এ Click করুন।

## ৪. একজন CHW-এর জন্য Google Form তৈরি

প্রত্যেক CHW-এর জন্য এই কাজটি একবার করতে হবে।

### ৪.১. CHW-এর তথ্য নির্ধারণ

Apps Script Editor থেকে `Code.gs` File খুলুন।

File-এর শুরুতে `CHW_CONFIG` নামে একটি অংশ রয়েছে। এখানে সংশ্লিষ্ট CHW-এর তথ্য এবং তার কাজের আওতাধীন এলাকার তথ্য লিখতে হবে।

উদাহরণ:

```javascript
const CHW_CONFIG = {
  name: 'Test CHW',
  mobile: '01000000000',
  upazilas: ['Kutubdia'],
  unions: ['Union A', 'Union B'],
  wards: ['1', '2', '3'],
  groups: ['Group 1.1', 'Group 1.2']
};
```

প্রতিটি তথ্যের অর্থ:

| Field | কী লিখতে হবে |
|---|---|
| `name` | CHW-এর নাম |
| `mobile` | CHW-এর Mobile Number |
| `upazilas` | CHW যে Upazila-তে কাজ করবেন |
| `unions` | তার কাজের আওতাধীন Union/Camp |
| `wards` | নির্ধারিত Ward Number |
| `groups` | Consolidated Worksheet এবং Excel Report-এ Survey-এর তথ্য যে Group অনুযায়ী সাজানো হবে, সেসব Group-এর নাম |

একজন CHW একাধিক Union, Ward অথবা Group-এ কাজ করলে সংশ্লিষ্ট List-এ একাধিক নাম যুক্ত করা যাবে।

একই Group-এর তথ্য একসঙ্গে Consolidate করতে হলে সব Form-এ সেই Group-এর নাম একইভাবে লিখতে হবে।

Mobile Number অবশ্যই Quotation Mark-এর মধ্যে লিখতে হবে, যাতে শুরুর `0` বাদ না যায়।

### ৪.২. Form তৈরি করা

1. CHW-এর তথ্য লেখার পর `Code.gs` Save করুন।
2. Apps Script Editor-এর উপরের Function Dropdown থেকে `createSurveyForm` নির্বাচন করুন।
3. `Run` Button-এ Click করুন।
4. প্রথমবার Google Permission চাইলে নির্দেশনা অনুযায়ী Permission দিন।
5. Execution Log-এ Form তৈরির ফলাফল দেখুন।

Form সফলভাবে তৈরি হলে Execution Log-এ এরকম তথ্য দেখা যাবে:

```text
Form edit URL: ...
Form created successfully.
Response worksheet: CHW - Test CHW
Form remains unpublished.
```

একই সঙ্গে Google Sheets Workbook-এ ওই CHW-এর নামে একটি নতুন Response Worksheet তৈরি হবে।

### ৪.৩. Google Permission দেওয়ার নিয়ম

নিজেদের তৈরি Apps Script প্রথমবার চালানোর সময় Google কিছু Permission চাইতে পারে।

`Google hasn't verified this app` নামে Warning দেখা গেলে নিশ্চিত হয়ে নিন যে এটি আপনার নিজের Setup করা Apps Script Project.

এরপর:

1. `Advanced` নির্বাচন করুন।
2. `Go to [Project Name] (unsafe)` নির্বাচন করুন।
3. System পরিচালনার জন্য প্রয়োজনীয় Permission-গুলো পর্যালোচনা করে অনুমতি দিন।

কোনো কারণে ওই Button-এ Click করলে Email Application খুলে গেলে Keyboard-এর `Tab` Key ব্যবহার করে সঠিক Button নির্বাচন করুন এবং `Enter` চাপুন।

Permission দেওয়ার কাজটি সাধারণত Initial Setup-এর সময় করতে হয়। নিয়মিত Form Submission বা Excel Download করার সময় বারবার Permission দেওয়ার প্রয়োজন হয় না।

## ৫. Google Form-এর Access নিয়ন্ত্রণ

নতুন তৈরি Form প্রথমে Unpublished অবস্থায় থাকবে। CHW-কে Form ব্যবহারের অনুমতি দেওয়ার আগে নিচের কাজগুলো করুন।

1. Execution Log থেকে Form-এর Edit URL খুলুন।
2. Form-এর প্রশ্নগুলো ঠিক আছে কি না দেখে নিন।
3. `Publish → Manage` নির্বাচন করুন।
4. General Access অংশে `Editor view` এবং `Responder view` উভয়ই `Restricted` রাখুন।
5. `Add people` অংশে সংশ্লিষ্ট CHW-এর Gmail Address লিখুন।
6. তার Role হিসেবে `Responder` নির্বাচন করুন।
7. Permission Save করুন।
8. Form-এর `Settings → Responses` অংশে Email Collection-এর জন্য `Verified` নির্বাচন করা আছে কি না নিশ্চিত করুন।
9. একাধিক Survey জমা দেওয়ার জন্য `Limit to 1 response` বন্ধ রাখুন।
10. সব ঠিক থাকলে Form Publish করুন।

এরপর Form-এর Responder Link সংশ্লিষ্ট CHW-কে পাঠিয়ে দিন।

**খেয়াল রাখবেন:** CHW-কে শুধু Form-এর `Responder` Access দিতে হবে। তাকে Google Sheets Workbook অথবা Form-এর `Editor` Access দেওয়ার প্রয়োজন নেই।

নির্ধারিত Gmail Account ছাড়া অন্য কোনো Account থেকে Form খোলার চেষ্টা করলে Google Access চাইবে।

## ৬. পরবর্তী CHW-এর জন্য Form তৈরি

একাধিক CHW-এর জন্য আলাদা Apps Script Project তৈরি করার প্রয়োজন নেই।

1. একই Apps Script Project-এর `Code.gs` খুলুন।
2. `CHW_CONFIG` অংশে নতুন CHW-এর তথ্য লিখুন।
3. File Save করুন।
4. আবার `createSurveyForm` Run করুন।
5. নতুন Form-এর Responder Access নির্ধারণ করে Publish করুন।

এভাবে আগের Form এবং তার Response Worksheet অপরিবর্তিত থাকবে। নতুন CHW-এর জন্য একই Workbook-এ আরেকটি Response Worksheet তৈরি হবে।

প্রত্যেক CHW-এর জন্য আলাদা ও শনাক্তযোগ্য নাম ব্যবহার করুন। একই নামের Worksheet আগে থেকেই থাকলে System নতুন Form তৈরি করা থেকে বিরত থাকবে।

## ৭. Automatic Consolidation চালু করা

সব CHW-এর জমা দেওয়া তথ্য স্বয়ংক্রিয়ভাবে Consolidated Worksheet-এ যুক্ত করার জন্য একটি Trigger Setup করতে হবে।

এই কাজটি পুরো Workbook-এর জন্য একবার করলেই হবে।

1. Apps Script Editor খুলুন।
2. বাম পাশের `Triggers` Icon-এ Click করুন।
3. `Add Trigger` নির্বাচন করুন।
4. নিচের Settings অনুযায়ী Trigger তৈরি করুন:

| Setting | Value |
|---|---|
| Choose which function to run | `refreshConsolidatedSheet` |
| Choose which deployment should run | `Head` |
| Select event source | `From spreadsheet` |
| Select event type | `On form submit` |

5. Trigger Save করুন।
6. `refreshConsolidatedSheet` Function একবার Run করে Consolidated Worksheet তৈরি করুন।

এখন যেকোনো সংযুক্ত Google Form থেকে নতুন Survey জমা হলে Consolidated Worksheet স্বয়ংক্রিয়ভাবে Refresh হবে।

প্রত্যেক CHW-এর জন্য আলাদা Trigger তৈরি করার প্রয়োজন নেই।

## ৮. CHW কীভাবে তথ্য জমা দেবেন

CHW-এর কাজ খুবই সহজ।

1. Supervisor-এর কাছ থেকে পাওয়া Form Link খুলুন।
2. নির্ধারিত Gmail Account দিয়ে Sign in করুন।
3. Survey-এর তথ্য পূরণ করুন।
4. নির্ধারিত Upazila, Union, Ward এবং Group Dropdown থেকে নির্বাচন করুন।
5. প্রয়োজনীয় তারিখগুলো Date Picker ব্যবহার করে নির্ধারণ করুন।
6. তথ্য যাচাই করে `Submit` Button-এ Click করুন।
7. পরবর্তী পরিবারের তথ্য সংগ্রহের জন্য আবার Form খুলে নতুন Response জমা দিন।

CHW-এর নাম ও Mobile Number প্রতিবার লিখতে হবে না। Consolidated Worksheet তৈরির সময় System স্বয়ংক্রিয়ভাবে এগুলো যুক্ত করবে।

একইভাবে শিশুর Date of Birth থেকে তার বয়স স্বয়ংক্রিয়ভাবে হিসাব করা হবে।

## ৯. Supervisor কীভাবে তথ্য দেখবেন

Google Sheets Workbook খুললে প্রত্যেক CHW-এর জন্য আলাদা Response Worksheet দেখতে পাবেন।

এই Worksheet-গুলোতে থাকবে:

- তথ্য জমা দেওয়ার সময়।
- Respondent-এর Email Address।
- CHW-এর জমা দেওয়া Survey-এর তথ্য।

`Consolidated` নামে আলাদা Worksheet-এ সব CHW-এর তথ্য Group অনুযায়ী সাজানো থাকবে।

প্রতিটি Group-এর Serial Number ১ থেকে শুরু হবে। শিশুর বয়স Years, Months এবং Days হিসেবে দেখানো হবে।

কোনো Response-এ Group নির্বাচন করা না থাকলে সেটি `Unassigned Group` অংশে দেখা যাবে।

## ১০. জমা দেওয়া তথ্যে ভুল থাকলে

কোনো CHW ভুল তথ্য জমা দিলে Supervisor সংশ্লিষ্ট CHW-এর Response Worksheet থেকে সেই তথ্য সংশোধন করবেন।

এরপর:

1. Google Sheets-এর উপরের Menu থেকে `ECD Survey` নির্বাচন করুন।
2. `Refresh Consolidated`-এ Click করুন।

সংশোধিত তথ্য Consolidated Worksheet-এ দেখা যাবে।

সরাসরি Consolidated Worksheet-এ তথ্য সংশোধন করবেন না। কারণ পরবর্তী Refresh-এর সময় সেটি মূল Response Worksheet-এর তথ্য থেকে আবার তৈরি হবে।

একাধিকবার Refresh করলেও একই Record নতুন করে Duplicate হবে না।

## ১১. Consolidated Excel File Download

Microsoft Excel File Download করার জন্য Apps Script Editor খুলতে হবে না।

1. Google Sheets Workbook খুলুন।
2. উপরের Menu থেকে `ECD Survey` নির্বাচন করুন।
3. `Download Consolidated Excel`-এ Click করুন।
4. Excel File তৈরি হওয়া পর্যন্ত অপেক্ষা করুন।
5. Download Dialog দেখা গেলে `Download Excel` Button-এ Click করুন।

প্রথমবার Export করার সময় অতিরিক্ত Google Permission চাইলে অনুমতি দিতে হবে।

Download করা Excel File-এ শুধু Consolidated Worksheet থাকবে। আলাদা CHW Response Worksheet-গুলো এতে যুক্ত হবে না।

File-এর নামের সঙ্গে তৈরির তারিখ ও সময় যুক্ত থাকবে।

উদাহরণ:

```text
ECD-Consolidated-2026-12-19_171539.xlsx
```

Export করা Excel File-এর একটি Private Copy পরিচালনাকারী Google Account-এর Google Drive-এও সংরক্ষিত থাকবে।

## ১২. সাধারণ সমস্যা ও সমাধান

### Form খুললে Access চাইছে

CHW সঠিক Gmail Account ব্যবহার করছেন কি না যাচাই করুন। প্রয়োজনে Form-এর Responder Access পরীক্ষা করুন।

### Form তৈরি হচ্ছে না

`CHW_CONFIG` অংশের সব তথ্য ঠিকভাবে পূরণ করা হয়েছে কি না এবং একই নামে Worksheet আগে থেকে আছে কি না দেখুন।

### নতুন তথ্য Consolidated Worksheet-এ আসছে না

প্রথমে সংশ্লিষ্ট CHW-এর Response Worksheet-এ তথ্য জমা হয়েছে কি না দেখুন।

এরপর `ECD Survey → Refresh Consolidated` ব্যবহার করুন। প্রয়োজনে Apps Script-এর Trigger এবং Executions পরীক্ষা করুন।

### ECD Survey Menu দেখা যাচ্ছে না

Google Sheets Workbook-এর Browser Page Reload করুন।

### Excel Export হচ্ছে না

Google Drive API চালু আছে কি না এবং প্রয়োজনীয় Google Permission দেওয়া হয়েছে কি না যাচাই করুন।

Apps Script Editor-এর Executions অংশে Error-এর বিস্তারিত তথ্য দেখা যাবে।

## ১৩. গুরুত্বপূর্ণ নির্দেশনা

- CHW-দের কখনো Google Sheets Workbook-এর Editor Access দেবেন না।
- Google Form-এর Responder Access `Anyone with the link` করবেন না।
- Supervisor-এর Google Account নিরাপদ রাখুন।
- Response Worksheet-এর Column Heading পরিবর্তন বা Delete করবেন না।
- কোনো Record Delete করার আগে ভালোভাবে যাচাই করুন।
- Consolidated Worksheet-কে মূল তথ্য সংরক্ষণের স্থান হিসেবে ব্যবহার করবেন না।
- Survey-এর তথ্য এবং Download করা Excel File শুধু অনুমোদিত ব্যক্তিদের সঙ্গে Share করুন।
- বাস্তব Survey শুরু করার আগে প্রতিষ্ঠানের অনুমোদন নিন এবং Fictional Data দিয়ে পুরো System যাচাই করুন।

---

**Developer:** Kazi Rabbi Nur  
**Contact:** [kazirabbinur@gmail.com](mailto:kazirabbinur@gmail.com)
