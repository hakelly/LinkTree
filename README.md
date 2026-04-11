# 🔗 Bento Linktree

**코딩 몰라도 OK!** 나만의 링크트리를 무료로 만들 수 있는 오픈소스 프로젝트입니다.

> 💡 클로드 코드(Claude Code)나 커서(Cursor) 같은 AI 코딩 도구에 이 레포 주소를 던져주기만 하면 알아서 설치해줍니다.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![Vercel](https://img.shields.io/badge/Deploy-Vercel-blue) ![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ 이런 걸 할 수 있어요

| 기능 | 설명 |
|------|------|
| 🎨 **프로필 꾸미기** | 이름, 소개글, 프로필 사진, SNS 채널 설정 |
| 📂 **카테고리 분류** | 링크를 카테고리별로 정리, 드래그로 순서 변경 |
| 🔗 **링크 관리** | 추가/삭제/편집, 썸네일 자동 표시 |
| ⏰ **노출 기한** | "이 링크는 4월 30일까지만 보여줘" 같은 설정 |
| 📊 **방문 분석** | 누가 몇 번 클릭했는지 한눈에 확인 |
| 🌐 **12종 SNS 아이콘** | LinkedIn, Instagram, YouTube, X 등 내장 |
| 🔒 **비밀번호 보호** | 관리자 페이지는 비밀번호로 보호 |
| 📱 **모바일 대응** | 스마트폰에서도 깔끔하게 표시 |

---

## 🚀 설치 방법 (AI 도구 사용 — 가장 쉬움!)

### Claude Code를 사용하는 경우

터미널에서 이렇게 말하면 됩니다:

```
이 GitHub 레포를 클론하고 설치해줘: https://github.com/seulkikaang/bento-linktree
```

Claude Code가 알아서 다운로드하고, 필요한 패키지를 설치해줍니다.

### Cursor를 사용하는 경우

1. 이 레포를 Fork (우측 상단 Fork 버튼)
2. Cursor에서 프로젝트 열기
3. 채팅창에 "이 프로젝트 설치하고 실행해줘"라고 말하기

---

## 🌐 Vercel에 배포하기 (내 링크트리를 인터넷에 공개!)

### 방법 1: AI한테 시키기 (추천! 🤖)

Claude Code에 Vercel MCP가 연결되어 있다면, 이렇게 말하면 됩니다:

```
이 프로젝트를 Vercel에 배포해줘.
환경변수 ADMIN_USERNAME은 "admin"으로,
ADMIN_PASSWORD는 "내가원하는비밀번호"로 설정해줘.
KV 스토리지랑 Blob 스토리지도 만들어서 연결해줘.
```

AI가 알아서 해줍니다! ✨

### 방법 2: Vercel 사이트에서 직접 하기

코딩을 전혀 몰라도 할 수 있습니다. 차근차근 따라오세요.

#### Step 1. 이 레포를 내 GitHub에 복사하기

1. 이 페이지 우측 상단의 **Fork** 버튼을 클릭
2. **Create fork** 클릭
3. 끝! 내 GitHub에 복사되었습니다

#### Step 2. Vercel에 연결하기

1. [vercel.com](https://vercel.com) 접속
2. **Sign Up** → **Continue with GitHub** (GitHub 계정으로 로그인)
3. 로그인 후 **Add New...** → **Project** 클릭
4. 방금 Fork한 `bento-linktree` 레포를 찾아서 **Import** 클릭

#### Step 3. 비밀번호 설정하기 ⚠️ 중요!

Import 화면에서 **Environment Variables** 섹션을 찾으세요.

두 가지를 입력해야 합니다:

| Name 칸에 입력 | Value 칸에 입력 |
|---------------|----------------|
| `ADMIN_USERNAME` | 원하는 아이디 (예: `admin`) |
| `ADMIN_PASSWORD` | 원하는 비밀번호 (예: `MyStr0ng!Pass`) |

각각 입력 후 **Add** 버튼을 눌러주세요.

> ⚠️ **비밀번호를 설정하지 않으면 관리자 페이지에 접속할 수 없습니다!**

#### Step 4. 배포하기

**Deploy** 버튼 클릭 → 1~2분 기다리면 끝!

배포가 완료되면 `https://내프로젝트.vercel.app` 같은 주소가 생깁니다.

#### Step 5. 데이터 저장소 연결하기

링크를 추가/수정하려면 저장소가 필요합니다.

1. Vercel 대시보드에서 내 프로젝트 클릭
2. 상단 **Storage** 탭 클릭
3. **Create Database** 클릭

**KV (데이터 저장용):**
- KV 선택 → 이름 입력 (아무거나 OK) → **Create** 클릭

**Blob (이미지 업로드용):**
- 다시 **Create Database** → Blob 선택 → 이름 입력 → **Create** 클릭

4. ⚡ **중요!** Storage를 만든 후 **다시 배포**해야 적용됩니다:
   - 상단 **Deployments** 탭 → 가장 최근 배포 옆 `...` 클릭 → **Redeploy** → **Redeploy** 확인

#### Step 6. 관리자 페이지 접속하기 🎉

`https://내프로젝트.vercel.app/admin` 에 접속하면 됩니다!

로그인 창이 뜨면 Step 3에서 설정한 아이디/비밀번호를 입력하세요.

---

## 📱 관리자 페이지 사용법

`내사이트주소/admin`에 접속하면 관리자 페이지가 나옵니다.

### 👤 프로필 설정
- **이름** — 페이지에 표시될 이름
- **핸들** — @로 시작하는 닉네임 (예: @marketer.ai)
- **소개글** — 줄바꿈으로 여러 줄 입력 가능
- **프로필 사진** — Upload 버튼으로 업로드
- **VIEWS 노출** — 방문자 수 표시 여부 (토글 스위치)

### 🌐 SNS 채널
- 드롭다운에서 플랫폼을 선택하면 아이콘이 자동 적용됩니다
- LinkedIn, Instagram, YouTube, X, Facebook, GitHub, TikTok, Threads, Brunch, Blog, Email, Custom 중 선택
- **추가** 버튼으로 새 채널 추가, 🗑️ 아이콘으로 삭제

### 🔗 링크 관리
- 각 카테고리 안에서 **+** 버튼으로 링크 추가
- ⚙️ 톱니바퀴 아이콘으로 편집 (제목, URL, 이미지, 카테고리, 노출 종료일 등)
- 🗑️ 휴지통 아이콘으로 삭제
- 링크를 **드래그**해서 순서 변경 또는 다른 카테고리로 이동

### 📂 카테고리 관리
- **카테고리 추가** — 상단 버튼 클릭
- ✏️ 연필 아이콘으로 이름 변경
- 🗑️ 카테고리 삭제 시 안에 링크가 있으면 확인 메시지가 나옵니다

### ⏰ 노출 종료일
- 링크 편집 화면에서 날짜를 설정하면, 그 날짜가 지나면 자동으로 숨겨집니다
- 기간 한정 이벤트, 프로모션에 유용!

### 📊 방문 & 클릭 분석
- 꺽쇠(▶) 클릭하면 펼쳐집니다
- 최근 7일 방문자 수 + 링크별 클릭 수 확인

### 💾 저장하기
- 변경사항은 우측 상단 **Save** 버튼을 눌러야 저장됩니다!

---

## 🔑 비밀번호 변경하기

비밀번호를 바꾸고 싶을 때:

1. [vercel.com](https://vercel.com) 로그인
2. 내 프로젝트 클릭
3. **Settings** 탭 → 좌측 **Environment Variables** 클릭
4. `ADMIN_PASSWORD` 옆의 `...` → **Edit** → 새 비밀번호 입력 → **Save**
5. **Deployments** 탭 → 최근 배포 → `...` → **Redeploy**

> ⚠️ 비밀번호는 절대 코드 파일에 직접 적지 마세요. 항상 Vercel 환경변수로 관리하세요.

---

## 🌍 내 도메인 연결하기 (선택사항)

`나만의주소.com`으로 접속하게 하고 싶다면:

1. Vercel 대시보드 → **Settings** → **Domains**
2. 내 도메인 입력 후 **Add**
3. 도메인 업체(가비아, Cloudflare 등)에서 DNS 설정을 Vercel이 안내하는 대로 변경

---

## ❓ 자주 묻는 질문

**Q: 정말 무료인가요?**
> 네! Vercel 무료 플랜(Hobby)으로 충분합니다. 저장소(KV, Blob)도 무료 티어가 있어요.

**Q: 코딩을 전혀 몰라도 되나요?**
> 네! Fork → Vercel 배포 → Admin에서 관리. 코드를 볼 일이 없습니다.

**Q: 링크를 몇 개까지 넣을 수 있나요?**
> 제한 없습니다.

**Q: 모바일에서도 관리할 수 있나요?**
> 네! Admin 페이지도 모바일에 대응됩니다.

**Q: 문제가 생기면 어떻게 하나요?**
> Claude Code에 "이 에러 해결해줘"라고 에러 메시지를 보여주면 대부분 해결됩니다.

---

## 📄 License

MIT License — 누구나 자유롭게 사용, 수정, 배포할 수 있습니다.
