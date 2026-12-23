# FocusFlow — 溫柔覺察你的日常時間

FocusFlow 是一個專注於數位健康與時間覺察的 React 網頁應用，提供螢幕使用時間分析、番茄鐘專注計時、每日目標追蹤與溫柔提醒機制，並支援 Warm 與 Editorial 兩種視覺主題切換（狀態自動保存於瀏覽器 `localStorage`）。

## 技術棧

- **前端框架**：React 19 + TypeScript
- **建置工具**：Vite 8（`@vitejs/plugin-react`）
- **樣式系統**：Tailwind CSS v4（`@tailwindcss/vite`）
- **圖示庫**：Lucide React

## 目錄結構

```text
FocusFlow/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions CI 與 GitHub Pages 自動部署流程
├── src/
│   ├── components/             # 共用元件（AppShell、LogoMark、ReminderModal、Switch）
│   ├── context/                # FocusFlowContext（全域狀態、目標與 localStorage 同步）
│   ├── views/                  # 頁面視圖（Dashboard、TimeInsights、FocusMode、Goals、Profile）
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── design/                     # 靜態設計參考稿
├── .env.example                # 環境變數範例檔（不含實際金鑰）
├── .gitignore                  # Git 忽略規則
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## 環境需求與本機開發操作

### 1. 環境需求

- **Node.js**：`^20.19.0 || >=22.12.0`（本機驗證環境：Node `v26.15.1` / npm `11.21.3`）

### 2. 安裝相依套件

```bash
npm install
```

### 3. 常用指令

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器（預設埠號 `3000`，監聽 `0.0.0.0`） |
| `npm run typecheck` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run lint` | 同 `typecheck`，執行型別檢查 |
| `npm run build` | 打包正式環境靜態資源至 `dist/` |
| `npm run preview` | 本機預覽 `dist/` 打包結果 |
| `npm run clean` | 清除 `dist/` 建置輸出目錄 |

啟動後於瀏覽器開啟 `http://localhost:3000/` 即可使用。

## GitHub Actions 自動部署設定（GitHub Pages）

本專案已於 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 設定 CI 檢查與 GitHub Pages 自動部署流程：

1. **Pull Request 檢查（`pull_request` → `main`）**：
   - 執行 `npm ci`、`npm run typecheck` 與 `npm run build`，確保程式碼可通過型別檢查與正式打包。
2. **正式部署（`push` → `main` 或手動 `workflow_dispatch`）**：
   - 執行 `npm ci` 與 `npm run typecheck`。
   - 透過 `actions/configure-pages@v5` 取得 GitHub Pages 基底路徑，執行 `npm run build -- --base="${{ steps.pages.outputs.base_path }}/"`。
   - 透過 `actions/upload-pages-artifact@v3` 與 `actions/deploy-pages@v4` 自動部署至 GitHub Pages。

### 首次上線設定步驟

1. 將本次設定推送到 GitHub `main` 分支：
   ```bash
   git add .
   git commit -m "chore: configure package.json, gitignore, and GitHub Pages deploy workflow"
   git push origin main
   ```
2. 前往 GitHub 專案頁面 **Settings → Pages**。
3. 在 **Build and deployment → Source** 選擇 **GitHub Actions**。
4. 前往 **Actions** 分頁確認 `Build and Deploy to GitHub Pages` 執行成功後，即可透過 `https://taixxv.github.io/FocusFlow/` 瀏覽線上版本（或於 Actions 頁面點選 **Run workflow** 手動觸發部署）。

## `.gitignore` 設計說明

為了避免將大型相依目錄、建置產物、系統暫存檔與敏感資訊上傳至 GitHub，[`.gitignore`](.gitignore) 已排除以下項目：

- **套件與快取目錄**：`node_modules/`、`.npm/`、`.pnpm-store/`、`.pnp*`
- **建置與測試產物**：`dist/`、`dist-ssr/`、`build/`、`coverage/`、`.vite/`、`.cache/`、`*.tsbuildinfo`、`playwright-report/`、`test-results/`
- **隱私與環境設定檔**：`.env`、`.env.*`（保留 `!.env.example`）、`*.local`、`*.pem`、`*.key`、`*.crt`、`*.p12`、`.secrets/`、`credentials*.json`
- **系統、編輯器與暫存檔**：`.DS_Store`、`._*`、`Thumbs.db`、`Desktop.ini`、`.vscode/*`（保留 `!.vscode/extensions.json`）、`.idea/`、`*.log`、`*.tmp`、`*.temp`、`*.swp`、`*.swo`、`*~`

> 注意：`package-lock.json` 未被忽略，建議隨程式碼一同提交，以確保 GitHub Actions 執行 `npm ci` 時版本一致。

## 專案設定操作紀錄

1. **整理 `package.json`**：
   - 更新專案名稱為 `focusflow`、版本為 `1.0.0`，補充 `description` 與 `engines`（`^20.19.0 || >=22.12.0`）。
   - 保留實際使用到的執行期套件（`react`、`react-dom`、`lucide-react`），將建置工具（`vite`、`@vitejs/plugin-react`、`@tailwindcss/vite`、`tailwindcss`、`typescript`、`@types/*`）歸類至 `devDependencies`，並移除未使用的範本套件（`express`、`dotenv`、`@google/genai`、`motion`、`tsx`、`esbuild`、`autoprefixer`、`@types/express`）。
   - 新增 `typecheck` 指令，更新 `clean` 指令為 `rm -rf dist`。
2. **套件安裝與啟動驗證**：
   - 執行 `npm install` 安裝並產生 `package-lock.json`（0 vulnerabilities）。
   - 執行 `npm run typecheck` 與 `npm run build` 驗證通過。
   - 啟動 `npm run dev`（`http://localhost:3000/`）確認開發伺服器可正常啟動並回傳 `HTTP/1.1 200 OK`。
3. **新增部署工作流程與完善版本控制規則**：
   - 建立 `.github/workflows/deploy.yml` 支援 GitHub Pages 自動部署。
   - 擴充 `.gitignore` 過濾不必要目錄、暫存檔與隱私檔案。
   - 撰寫本 `README.md` 記錄操作與部署方式。
