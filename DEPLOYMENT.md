# 배포 가이드

## Vercel 배포 방법

### 방법 1: Vercel CLI 사용 (가장 빠름)

1. **Vercel CLI 설치**
   ```bash
   npm i -g vercel
   ```

2. **프로젝트 빌드 테스트**
   ```bash
   npm run build
   ```

3. **Vercel 로그인 및 배포**
   ```bash
   vercel login
   vercel
   ```
   
   - 첫 배포 시 질문에 답변:
     - Set up and deploy? → **Y**
     - Which scope? → 본인 계정 선택
     - Link to existing project? → **N** (새 프로젝트)
     - Project name? → 엔터 (기본값 사용) 또는 원하는 이름
     - Directory? → **./** (현재 디렉토리)
     - Override settings? → **N**

4. **프로덕션 배포**
   ```bash
   vercel --prod
   ```

### 방법 2: Vercel 웹사이트 사용 (GitHub 연동)

1. **GitHub에 코드 업로드**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```

2. **Vercel 웹사이트 접속**
   - https://vercel.com 접속
   - GitHub 계정으로 로그인

3. **프로젝트 가져오기**
   - "Add New..." → "Project" 클릭
   - GitHub 저장소 선택
   - "Import" 클릭

4. **배포 설정**
   - Framework Preset: **Next.js** (자동 감지됨)
   - Root Directory: **./** (기본값)
   - Build Command: `npm run build` (자동 설정됨)
   - Output Directory: `.next` (자동 설정됨)

5. **Deploy 클릭**
   - 자동으로 빌드 및 배포 시작
   - 완료되면 배포 URL 제공

### 배포 후 확인사항

1. **빌드 오류 확인**
   - Vercel 대시보드에서 빌드 로그 확인
   - 오류가 있으면 수정 후 재배포

2. **환경 변수 설정 (필요시)**
   - Vercel 대시보드 → Settings → Environment Variables
   - 필요한 환경 변수 추가

3. **도메인 설정 (선택사항)**
   - Vercel 대시보드 → Settings → Domains
   - 커스텀 도메인 추가 가능

### 자동 배포 설정

GitHub과 연동하면:
- `main` 브랜치에 푸시할 때마다 자동 배포
- Pull Request 생성 시 프리뷰 배포

## 대안: Netlify 배포

1. **Netlify CLI 설치**
   ```bash
   npm i -g netlify-cli
   ```

2. **배포**
   ```bash
   netlify login
   netlify init
   netlify deploy --prod
   ```

## 주의사항

- `public` 폴더의 이미지 파일들이 모두 포함되어 있는지 확인
- 환경 변수가 필요한 경우 Vercel 대시보드에서 설정
- 빌드 오류 시 로컬에서 `npm run build` 테스트 권장

