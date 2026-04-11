# Bento Linktree

나만의 링크트리를 무료로 만들 수 있는 오픈소스 프로젝트입니다.  
Next.js + Vercel KV 기반으로 Admin 패널에서 모든 것을 관리할 수 있습니다.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **Admin 패널** — `/admin`에서 모든 링크, 프로필, 카테고리를 관리
- **카테고리 관리** — 카테고리 생성/편집/삭제, 드래그앤드롭으로 링크 이동
- **SNS 채널** — 12종 내장 아이콘 (LinkedIn, Threads, Instagram, YouTube, X, Facebook, GitHub, TikTok, Blog, Brunch, Email, Custom)
- **프로필 설정** — 이름, 핸들, 소개글, 프로필 사진 편집
- **Favicon** — 이모지 또는 이미지로 사이트 아이콘 설정
- **노출 기한** — 링크별 노출 종료일 설정 (기간 한정 프로모션 등)
- **방문 분석** — 일별 방문자 수, 링크별 클릭 수 트래킹
- **VIEWS 노출** — 방문 수 표시 on/off 토글
- **비밀번호 보호** — Admin 패널 Basic Auth
- **반응형 디자인** — 모바일/데스크톱 자동 대응
- **자동 Favicon** — 링크 아이콘 미설정 시 Google Favicon API로 자동 표시

---

## Quick Start (5분 배포)

### 1. Fork & Clone

```bash
# 이 레포를 Fork한 후
git clone https://github.com/YOUR_USERNAME/bento-linktree.git
cd bento-linktree
npm install
```

### 2. Vercel에 배포

1. [vercel.com](https://vercel.com)에 로그인
2. **Add New → Project** 클릭
3. Fork한 레포를 선택
4. **Environment Variables** 설정:

| 변수명 | 값 | 설명 |
|--------|---|------|
| `ADMIN_USERNAME` | 원하는 사용자명 | Admin 로그인 ID |
| `ADMIN_PASSWORD` | 강력한 비밀번호 | Admin 로그인 비밀번호 |

5. **Deploy** 클릭

### 3. Vercel KV 연결 (데이터 저장용)

1. Vercel 대시보드 → 프로젝트 → **Storage** 탭
2. **Create Database** → **KV** 선택
3. 이름 입력 후 생성 → 환경변수가 자동으로 연결됩니다
4. **Redeploy** 한 번 실행 (Settings → Deployments → 최근 배포의 `...` → Redeploy)

### 4. Vercel Blob 연결 (이미지 업로드용)

1. Vercel 대시보드 → 프로젝트 → **Storage** 탭
2. **Create Database** → **Blob** 선택
3. 이름 입력 후 생성 → 환경변수가 자동으로 연결됩니다
4. **Redeploy** 한 번 실행

### 5. Admin 접속

`https://your-domain.vercel.app/admin` 접속 → 설정한 ID/비밀번호 입력

---

## 비밀번호 설정 / 변경

**절대로 코드에 비밀번호를 직접 적지 마세요.**

비밀번호는 Vercel 환경변수로만 관리합니다:

1. Vercel 대시보드 → 프로젝트 → **Settings** → **Environment Variables**
2. `ADMIN_USERNAME`과 `ADMIN_PASSWORD` 값을 수정
3. **Redeploy** 실행

로컬 개발 시에는 `.env.local` 파일을 만들어 사용:

```bash
cp .env.example .env.local
# .env.local 파일을 편집하여 비밀번호 설정
```

> `.env.local`은 `.gitignore`에 포함되어 있어 Git에 올라가지 않습니다.

---

## Admin 사용법

### 프로필 설정
- 이름, 대표 핸들(@...), 소개글 편집
- 프로필 사진 업로드
- VIEWS (방문 수) 표시 여부 토글

### SNS 채널 관리
- 플랫폼 선택 시 내장 아이콘 자동 적용
- 채널 추가/삭제, URL 및 이름 편집

### 링크 관리
- **카테고리별 그룹** — 링크가 카테고리로 분류되어 표시
- **드래그앤드롭** — 링크를 드래그하여 순서 변경 및 카테고리 간 이동
- **링크 추가** — 각 카테고리의 `+` 버튼 클릭
- **링크 편집** — 톱니바퀴 아이콘 클릭 (제목, URL, 이미지, 아이콘, 카테고리, 그리드 크기, 노출 종료일)
- **노출 종료일** — 날짜 설정 시 해당일 이후 자동으로 페이지에서 숨김

### 카테고리 관리
- **카테고리 추가** — 상단 "카테고리 추가" 버튼
- **카테고리 이름 편집** — 연필 아이콘 클릭
- **카테고리 삭제** — 휴지통 아이콘 (링크 포함 시 확인 다이얼로그)
- **"최상단 기본 노출"** — 카테고리 없이 최상단에 표시할 링크

### Site Settings
- 사이트 타이틀 변경
- Favicon을 이모지 또는 업로드 이미지로 설정

### 방문 & 클릭 분석
- 최근 7일 일별 방문자 수
- 링크별 클릭 수 (오늘 / 7일 합계)
- 꺽쇠 클릭으로 접기/펼치기

> 모든 변경은 **Save 버튼을 눌러야** 저장됩니다.

---

## 로컬 개발

```bash
# 환경변수 설정
cp .env.example .env.local
# .env.local에 실제 값 입력

# 개발 서버 실행
npm run dev

# http://localhost:3000 — 메인 페이지
# http://localhost:3000/admin — 관리자 페이지
```

---

## 기술 스택

| 기술 | 용도 |
|------|------|
| [Next.js 16](https://nextjs.org) | React 프레임워크 |
| [Vercel KV](https://vercel.com/docs/storage/vercel-kv) | 데이터 저장 (Redis) |
| [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) | 이미지 업로드 |
| [Tailwind CSS](https://tailwindcss.com) | 스타일링 |
| [@dnd-kit](https://dndkit.com) | 드래그앤드롭 |
| [Lucide Icons](https://lucide.dev) | 아이콘 |

---

## 프로젝트 구조

```
├── app/
│   ├── page.tsx              # 메인 링크트리 페이지
│   ├── admin/page.tsx        # Admin 관리 패널
│   ├── layout.tsx            # 레이아웃 (폰트, 메타데이터)
│   ├── api/
│   │   ├── data/route.ts     # 데이터 조회 API
│   │   ├── save/route.ts     # 데이터 저장 API
│   │   ├── upload/route.ts   # 이미지 업로드 API
│   │   ├── favicon/route.ts  # 이모지 Favicon SVG 생성
│   │   └── link-views/       # 방문 분석 API
│   └── out/[id]/route.ts     # 클릭 트래킹 리디렉트
├── components/
│   ├── BentoGrid.tsx         # 링크 그리드 컴포넌트
│   ├── BentoItem.tsx         # 개별 링크 카드
│   ├── ProfileHeader.tsx     # 프로필 헤더
│   └── SortableBentoItem.tsx # 드래그 가능한 링크 카드
├── data/
│   └── bento-data.json       # 기본 샘플 데이터 (KV 없을 때 폴백)
├── utils/                    # 유틸리티 함수들
├── types/                    # TypeScript 타입 정의
├── public/social/            # SNS 아이콘 SVG (12종)
└── middleware.ts             # Admin Basic Auth
```

---

## 커스터마이징

### 기본 카테고리 변경

`utils/link-presentation.ts`에서 `DEFAULT_CATEGORY_OPTIONS` 수정:

```ts
export const DEFAULT_CATEGORY_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'projects', label: 'Projects' },
  // 원하는 카테고리 추가
];
```

또는 Admin 패널에서 직접 추가/편집/삭제 가능합니다.

### 기본 SNS 채널 변경

`utils/link-presentation.ts`에서 `FIXED_SOCIAL_LINKS` 수정, 또는 Admin 패널에서 직접 관리.

### 디자인 변경

- `app/globals.css` — CSS 변수 (색상, 폰트 등)
- `app/layout.tsx` — Google Fonts 설정
- `components/BentoItem.tsx` — 링크 카드 디자인

---

## FAQ

**Q: Vercel 무료 플랜으로 사용 가능한가요?**  
A: 네. Vercel Hobby (무료) 플랜으로 충분합니다. KV와 Blob도 무료 티어가 있습니다.

**Q: 커스텀 도메인을 연결할 수 있나요?**  
A: 네. Vercel 대시보드 → Settings → Domains에서 연결합니다.

**Q: 데이터는 어디에 저장되나요?**  
A: Vercel KV (Redis)에 저장됩니다. KV를 연결하지 않으면 `data/bento-data.json`이 폴백으로 사용됩니다.

**Q: 이미지는 어디에 업로드되나요?**  
A: Vercel Blob Storage에 업로드됩니다. Blob을 연결하지 않으면 이미지 업로드 기능이 동작하지 않습니다.

---

## License

MIT License — 자유롭게 사용, 수정, 배포하세요.
