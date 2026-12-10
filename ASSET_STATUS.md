# Asset and content status

| Asset / content | Status | Notes |
|---|---|---|
| Firgi profile portrait | Included | User-selected previously edited profile image; optimized to `Asset/img/firgi-portrait.webp`. Original PNG is retained. |
| MotoLedger screenshots | Included | Three screenshots from the uploaded project documentation. |
| WealthPilot screenshots | Included | One authentic screenshot from the uploaded project documentation. |
| Attendance UTI screenshots | Included | Login, admin overview, and program-management views. A report screenshot containing student personal data was excluded. |
| WisataKu screenshots | Included | Home, explore/listing, and analytics screenshots from the uploaded project documentation. |
| Project documentation | Reviewed | Details are summarized in `src/data/projects.json`; WisataKu technical stack is cross-checked with the public SaiBumi Explore README. |
| CV PDF | Pending | The user requested to add the CV later. No CV action is exposed yet. |
| Certificates / awards | Not displayed | No unverified achievement claims have been added. |
| Email / Instagram | Included | Email and Instagram link supplied by the user. |
| EN / ID language selector | Included | Stores preference in `localStorage`; DOM observer only watches inserted/removed nodes to avoid self-triggered translation loops. |

All project screenshots are stored as optimized WebP files in `Asset/img/projects/`.
