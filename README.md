# skill-agent

Repositori ini berisi kumpulan **Claude Code Skills** (mengikuti standar terbuka Agent Skills) yang dirancang agar reusable lintas proyek, bahasa pemrograman, dan framework. Tujuan utamanya adalah menyediakan panduan terstruktur bagi AI coding agent agar bekerja dengan standar rekayasa perangkat lunak tingkat senior secara konsisten.

## Tujuan Repositori

- **Standarisasi cara kerja AI Agent**: Mengarahkan agent agar memahami codebase terlebih dahulu, menghormati arsitektur yang ada, memisahkan fakta terverifikasi dari asumsi, dan tidak melakukan refactor spekulatif.
- **Reusable & Framework-Agnostic**: Skill tidak terikat pada satu bahasa, framework, atau database tertentu, sehingga dapat dipasang di proyek baru maupun proyek yang sudah berjalan.
- **Progressive Disclosure**: Instruksi utama di `SKILL.md` dibuat ringkas, sementara panduan teknis mendalam dipecah ke dalam `references/` dan `templates/` agar agent hanya memuat konteks yang relevan dengan tugas saat ini.

## Struktur Repositori

```text
.
├── .claude/
│   └── skills/
│       └── senior-backend-architect/
│           ├── SKILL.md
│           ├── references/
│           │   ├── project-onboarding.md
│           │   ├── architecture-and-design.md
│           │   ├── security.md
│           │   ├── database-engineering.md
│           │   ├── payments-and-critical-ops.md
│           │   ├── integrations-and-resilience.md
│           │   ├── testing-and-verification.md
│           │   └── handover-and-documentation.md
│           └── templates/
│               ├── plan-be.md
│               └── project-context/
│                   ├── project-overview.md
│                   ├── architecture.md
│                   ├── implementation-status.md
│                   └── technical-debt.md
├── LICENSE
└── README.md
```

## Skill yang Tersedia

### `senior-backend-architect`

Skill untuk memandu pekerjaan backend engineering end-to-end, baik saat memulai layanan baru maupun melanjutkan codebase yang sudah ada atau belum terdokumentasi dengan baik:

- **Onboarding & Discovery Proporsional**: Menelusuri alur eksekusi aktual dari kode, mengidentifikasi utilitas yang sudah ada, dan memisahkan fakta terverifikasi, asumsi, serta hal yang belum diketahui.
- **Perencanaan Wajib untuk Tugas Non-Trivial**: Menyimpan rencana kerja di repositori target pada `docs/plan-be/YYYY-MM-DD-<task-slug>.md` menggunakan template `templates/plan-be.md`.
- **Konteks Proyek Kondisional**: Menyediakan template kosong di `templates/project-context/` untuk membuat `docs/project-context/` di repositori target bila dibutuhkan pada pekerjaan lintas sesi atau codebase kompleks.
- **Standar Engineering Backend**: Mencakup arsitektur & desain, keamanan (AuthN/AuthZ, pencegahan IDOR, isolasi tenant), database & migrasi aman, pembayaran & idempotency, integrasi eksternal & resiliensi, pengujian berbasis risiko, serta format handover yang akurat.

## Cara Menggunakan

1. **Level Proyek (di repositori ini)**: Skill sudah tersedia di `.claude/skills/senior-backend-architect/` dan dapat langsung dikenali oleh Claude Code saat membuka repositori ini.
2. **Salin ke Proyek Target Lain**: Salin direktori `.claude/skills/senior-backend-architect/` ke `<target-repo>/.claude/skills/senior-backend-architect/`.
3. **Level User (Global di semua proyek)**:
   ```bash
   mkdir -p ~/.claude/skills
   cp -r .claude/skills/senior-backend-architect ~/.claude/skills/
   ```

Setelah terpasang, Claude Code dapat memuat skill secara otomatis sesuai konteks tugas atau dipanggil langsung dengan `/senior-backend-architect`.

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).
