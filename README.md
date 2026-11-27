<div align="center">

<a id="top"></a>

# DailyTag (`dailytag`)

**A hyperlocal task marketplace & community micro-gig platform**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-dailytag--chi.vercel.app-720632?style=for-the-badge&logo=vercel&logoColor=white)](https://dailytag-chi.vercel.app/)
[![React](https://img.shields.io/badge/React-19.2-1C4668?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4.8-010101?style=for-the-badge&logo=socketdotio&logoColor=white)](https://socket.io/)
[![Razorpay](https://img.shields.io/badge/Razorpay-Wallet-0C2451?style=for-the-badge&logo=razorpay&logoColor=3395FF)](https://razorpay.com/)

[Live App](https://dailytag-chi.vercel.app/) · [Project Idea](#project-idea) · [How It Works](#how-it-works-end-to-end-process) · [Architecture](#architecture) · [Features](#features) · [Quick Start](#getting-started) · [API Reference](#backend-api-reference) · [Integration Status](#integration-checklist)

</div>

---

> **"Your problem, someone else’s earning."** — DailyTag connects people nearby who need everyday tasks completed with local students and helpers ready to earn flexibly.

---

## Project Idea

Everyday life is full of small, time-sensitive tasks—deliveries, errands, academic help, shop assistance, or quick support—that often get delayed due to lack of time. At the same time, many people (especially college students and local gig helpers) want simple, flexible ways to earn without long-term commitments.

**DailyTag** bridges this gap through a **hyperlocal micro-task marketplace** where anyone can post a task in simple text with a budget, and nearby helpers can accept, coordinate in real time, complete the work, and earn through an in-app wallet.

**Simple way :-** The main idea behind DailyTag is to create a platform where people who need help with everyday tasks can connect with nearby individuals who are willing to complete those tasks for a small payment. It makes getting everyday work done easier while providing students and local helpers with flexible earning opportunities.

<details>
<summary><strong>Who Is DailyTag For? (Target Users)</strong></summary>

| Persona | How They Use DailyTag |
| --- | --- |
| **College Students** | Earn flexible pocket money by completing small tasks around campus or nearby neighborhoods. |
| **Teachers & Office Staff** | Get quick help for daily errands and academic or administrative support tasks. |
| **Elderly Individuals** | Receive reliable local assistance for everyday activities and urgent needs. |
| **Shopkeepers & Small Businesses** | Find temporary runners, helpers, or on-demand support during busy hours. |
| **Anyone with a Daily Task** | Outsource small but important tasks quickly within a chosen kilometer radius. |

</details>

---

## How It Works (End-to-End Process)

```mermaid
flowchart TD
    S1["1. Discover & Sign In - Browse open local tasks as guest or log in with Google (Firebase)"] --> S2["2. Set Location & Radius - Pick city or area in LocationPicker and filter feed by km radius"]
    S2 --> S3A["3a. Creator: Post a Task - Add title, description, amount (INR), location and publish"]
    S2 --> S3B["3b. Helper: Accept a Task - Claim an OPEN task from HomeFeed and auto-start task chat"]
    S3A --> S4["4. Coordinate in Real-Time Chat - Socket.IO messaging, typing indicators and file attachments"]
    S3B --> S4
    S4 --> S5["5. Complete & Settle Wallet - Mark task COMPLETED, manage Razorpay wallet and transaction history"]
```

| Step | User Action | Behind the Scenes (`src/` & API) |
| --- | --- | --- |
| **1. Browse or Sign In** | Guests browse nearby `OPEN` tasks on `HomePage`; signing in via Google unlocks posting, accepting, chat, and wallet. | Firebase `signInWithPopup` issues an ID token -> `AuthProvider` syncs via `POST /api/v1/auth/firebase` & loads `GET /api/v1/users/me`. |
| **2. Pick Location & Radius** | Users select their area and adjust the search radius (`km`) and keyword search. | `LocationContext` persists the active coordinates (`lat`, `long`, `city`, `state`, `country`) and queries `GET /api/v1/tasks`. |
| **3. Post or Accept a Task** | **Creators** post tasks with budget and details; **Helpers** tap Accept on any open task. | Creators call `POST /api/v1/tasks` (`useuploadpost`); helpers call `PUT /api/v1/tasks/:taskId/accept` (`useAllTasks`) and immediately send an intro message. |
| **4. Chat & Collaborate** | Both parties confirm instructions, share images/files, and track task progress from dashboards. | `ChatProvider` + `useChatSocket` stream messages over Socket.IO (`join`, `send_message`, `receive_message`, `typing`) backed by `POST /api/v1/messages` & `POST /api/v1/upload`. |
| **5. Complete & Pay / Top-Up** | Task moves to `COMPLETED`; users top up their wallet or review transaction ledger (`TOPUP`, `LOCK`, `PAY`, `RELEASE`, `RECEIVE`, `WITHDRAW`). | `completeCurrentTask` calls `PUT /api/v1/tasks/:taskId/complete`; `WalletPage` & `useWalletTopup` call `POST /api/v1/wallets/add` to launch Razorpay Checkout and track `GET /api/v1/transactions/my`. |

<p align="right"><a href="#top">Back to Top</a></p>

---

## Architecture

### System Flow

```mermaid
flowchart LR
    U["User Browser (React 19 + Vite)"] -->|"Google Sign-In"| FB["Firebase Auth"]
    FB -->|"Firebase ID Token"| U
    U -->|"Bearer Token + REST (/api/v1)"| API["DailyTag REST API"]
    U <-->|"WebSocket (join, send_message, typing)"| WS["Socket.IO Server"]
    U -->|"Top-up Order"| API
    API -->|"order + key"| RP["Razorpay Checkout Modal"]
    RP -->|"Payment Confirmation"| U
```

### Task Lifecycle (`DailyTag_Docx_backend.pdf`)

```mermaid
stateDiagram-v2
    [*] --> OPEN : POST /api/v1/tasks
    OPEN --> ACCEPTED : PUT /tasks/:taskId/accept
    ACCEPTED --> IN_PROGRESS : PUT /tasks/:taskId/in-progess
    IN_PROGRESS --> COMPLETED : PUT /tasks/:taskId/complete
    ACCEPTED --> COMPLETED : PUT /tasks/:taskId/complete
    ACCEPTED --> CANCELLED : PUT /tasks/:taskId/cancle
    IN_PROGRESS --> CANCELLED : PUT /tasks/:taskId/cancle
    ACCEPTED --> DISPUTE : PUT /tasks/:taskId/dispute
    IN_PROGRESS --> DISPUTE : PUT /tasks/:taskId/dispute
```

---

## Features

| Area | What It Does | Key Files |
| --- | --- | --- |
| **Guest Feed** | Browse `OPEN` tasks, search by keyword, filter by radius (`km`), view About page | [HomePage.jsx](src/pages/public/HomePage.jsx), [useTasksQuery.js](src/hooks/useTasksQuery.js) |
| **Authentication** | Google OAuth via Firebase (`signInWithPopup`), auto Bearer token injection, backend user sync | [AuthProvider.jsx](src/context/AuthProvider.jsx), [axios.js](src/api/axios.js), [auth.js](src/api/private/auth.js) |
| **Location Feed** | Infinite-scroll nearby task feed (`useInfiniteQuery`), persisted location & radius filters | [HomeFeed.jsx](src/pages/private/HomeFeed.jsx), [LocationContext.jsx](src/context/LocationContext.jsx), [LocationPicker.jsx](src/components/location/LocationPicker.jsx) |
| **Task Creation & Dashboards** | Post tasks with budget & location; manage **My Feeds** (accepted) & **My Posts** (created + delete) | [useuploadpost.js](src/hooks/useuploadpost.js), [AssignedDashboard.jsx](src/pages/private/tasks/AssignedDashboard.jsx), [CreatorDashboard.jsx](src/pages/private/tasks/CreatorDashboard.jsx) |
| **Real-Time Chat** | Task-linked conversations, optimistic UI, attachments (`/upload`), typing indicator, read receipts | [ChatProvider.jsx](src/context/ChatProvider.jsx), [useChatSocket.js](src/hooks/useChatSocket.js), [chat.js](src/api/private/chat.js) |
| **Wallet & Payments** | Live wallet balance, paginated transaction history, Razorpay Checkout modal top-up | [WalletPage.jsx](src/pages/private/WalletPage.jsx), [useWalletTopup.js](src/hooks/wallet/useWalletTopup.js), [walletService.js](src/api/private/walletService.js) |
| **Profile & Theme** | View/edit profile (`fullName`, `bio`, `occupation`, `phone`, location), avatar crop + compression, Light/Dark theme | [ProfilePage.jsx](src/pages/private/ProfilePage.jsx), [AvatarCropModal.jsx](src/components/profile/AvatarCropModal.jsx), [ThemeContext.jsx](src/context/ThemeContext.jsx) |

<details>
<summary><strong>Explore Tech Stack & Dependencies</strong></summary>

| Category | Packages |
| --- | --- |
| **Core** | `react` (`^19.2.0`), `react-dom` (`^19.2.0`), `react-router-dom` (`^7.10.1`), `vite` (`^7.2.4`) |
| **UI & Styling** | `tailwindcss` (`^4.1.18`), `@tailwindcss/vite`, `@headlessui/react` (`^2.2.9`), `framer-motion` (`^12.23.26`), `lucide-react` (`^0.561.0`), `react-responsive` (`^10.0.1`), `react-hot-toast` (`^2.6.0`) |
| **Data & State** | `@tanstack/react-query` (`^5.90.12`), `axios` (`^1.13.2`), `zustand` (`^5.0.9`), `lodash` (`^4.17.23`) |
| **Auth & Real-Time** | `firebase` (`^12.6.0`), `socket.io-client` (`^4.8.3`) |
| **Image Handling** | `react-easy-crop` (`^5.5.6`), `browser-image-compression` (`^2.0.2`) |
| **Tooling** | `eslint` (`^9.39.1`), `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |

</details>

<details>
<summary><strong>Explore Project Structure</strong></summary>

```text
dailytag-m1/
├── DailyTag_Docx_backend.pdf       # Backend API specification document
├── index.html                      # Entry HTML (#root, #modal-root)
├── package.json                    # Scripts & dependencies
├── vite.config.js                  # Vite + React + Tailwind v4 configuration
├── eslint.config.js                # ESLint flat config
└── src/
    ├── App.jsx                     # QueryClient, Auth, Socket, Theme, Location, Router, Chat providers
    ├── main.jsx                    # React StrictMode bootstrap
    ├── index.css                   # Tailwind v4 utilities + light/dark CSS variables
    ├── api/
    │   ├── axios.js                # Axios client + Firebase Bearer token interceptor
    │   ├── tasks.js                # Public task feed API
    │   └── private/                # auth, chat, post, tasksService, transactionService, userAccount, walletService
    ├── components/                 # chat, guest-feed-UI, location, post, profile, tasks, tools, ui, wallet
    ├── constants/                  # defaultLocation.js, locations.js
    ├── context/                    # AuthProvider, ChatProvider, LocationContext, SocketContext, ThemeContext
    ├── firebase/                   # firebase.js (Web SDK setup)
    ├── hooks/                      # task-service/*, wallet/*, chat/location/upload hooks
    ├── layouts/                    # GuestLayout, MainLayout, ChatLayout (mobile)
    ├── pages/                      # public/* (Home, About, Login, Register) & private/* (Feed, Dashboard, Chat, Wallet, Profile)
    ├── router/                     # AppRouter.jsx
    └── utils/                      # constant.js, imageCache.js, locationStorage.js, normalizeContact.js
```

</details>

<details>
<summary><strong>Explore Routes & Layouts</strong></summary>

Managed by [AppRouter.jsx](src/router/AppRouter.jsx) based on `AuthContext` and `useIsMobile()`:

| Auth State | Path | Layout | Page |
| --- | --- | --- | --- |
| Guest | `/` | `GuestLayout` | `HomePage` |
| Guest | `/about` | `GuestLayout` | `AboutPage` |
| Guest | `/login` | `GuestLayout` | `LoginPage` |
| Guest | `/register` | `GuestLayout` | `RegisterPage` |
| Authenticated | `/` | `MainLayout` | `HomeFeed` |
| Authenticated | `/profile` | `MainLayout` | `ProfilePage` |
| Authenticated | `/dashboard` | `MainLayout` | `Dashboard` (redirects to `/dashboard/myfeeds`) |
| Authenticated | `/dashboard/myfeeds` | `MainLayout` | `AssignedDashboard` |
| Authenticated | `/dashboard/posts` | `MainLayout` | `CreatorDashboard` |
| Authenticated | `/messages` | `MainLayout` / `ChatLayout` (mobile) | `ChatPage` |
| Authenticated | `/wallet` | `MainLayout` | `WalletPage` |

</details>

<p align="right"><a href="#top">Back to Top</a></p>

---

## Getting Started

### 1. Prerequisites

- **Node.js** `v18+` and **npm**
- A **Firebase** project with **Google Sign-In** enabled
- Access to the DailyTag backend API (`VITE_API_BASE`)

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE=https://your-backend-host/api/v1

VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

> **Tip:** `src/utils/constant.js` also exports `host` and `socketHost` for the REST server and Socket.IO server.

### 3. Install & Run

```bash
# Install dependencies
npm install

# Start development server with HMR
npm run dev

# Run ESLint
npm run lint

# Build production bundle (dist/)
npm run build

# Preview production build
npm run preview
```

<p align="right"><a href="#top">Back to Top</a></p>

---

## Backend API Reference

> Derived from [DailyTag_Docx_backend.pdf](DailyTag_Docx_backend.pdf) (`{{base url}}/api/v1`).

<details>
<summary><strong>Base Response Format & Auth Rules</strong></summary>

```json
// Success
{
  "success": true,
  "message": "....",
  "data": [] // or {}
}

// Error
{
  "success": false,
  "message": "....",
  "data": null // or [] or {}
}
```

- **Public APIs**: No login required (`GET /api/v1/tasks`, `GET /api/v1/tasks/:taskId`), optionally accepting `Authorization: Bearer <firebase-token>`.
- **Private APIs**: Require `Authorization: Bearer <firebase-token>` (attached automatically by `src/api/axios.js`).

</details>

<details>
<summary><strong>1. Auth & Users (3 endpoints)</strong></summary>

| Method | Endpoint | Auth | Payload / Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/firebase` | Bearer | Register or log in with Firebase token. Optional body: `{ fullName, bio, occupation, phone }`. |
| `PATCH` | `/api/v1/users` | Bearer | Update user profile. Optional fields: `fullName`, `bio`, `occupation`, `avatar` (FILE), `phone`, `lat`, `long`, `city`, `state`, `country`, `pincode`, `fullAddress`. |
| `GET` | `/api/v1/users/me` | Bearer | *(Frontend `userAccount.js`)* Fetch current authenticated user profile. |

</details>

<details>
<summary><strong>2. Tasks & Filters (9 endpoints)</strong></summary>

| Method | Endpoint | Auth | Payload / Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/v1/tasks` | Bearer | Create task. Required: `title`, `description`, `amount`, `lat`, `long`, `city`, `state`, `country`. Optional: `currency`, `tags[]`, `category`, `deadline`, `pincode`, `fullAddress`, `media` (FILE). |
| `GET` | `/api/v1/tasks` | Optional | Paginated tasks (`total`, `page`, `limit`, `hasMore`, `tasks`). |
| `GET` | `/api/v1/tasks/:taskId` | Optional | Fetch single task by ID. |
| `PUT` | `/api/v1/tasks/:taskId/accept` | Bearer | Accept an open task. |
| `PUT` | `/api/v1/tasks/:taskId/in-progess` | Bearer | Mark accepted task in-progress *(PDF spelling; frontend calls `/in-progress`)*. |
| `PUT` | `/api/v1/tasks/:taskId/complete` | Bearer | Mark task completed. |
| `PUT` | `/api/v1/tasks/:taskId/cancle` | Bearer | Cancel accepted task *(PDF spelling; frontend calls `/cancel`)*. |
| `PUT` | `/api/v1/tasks/:taskId/dispute` | Bearer | Dispute accepted task. |
| `DELETE` | `/api/v1/tasks/:taskId` | Bearer | *(Frontend `tasksService.js`)* Delete user-created task. |

**Query Filters for `GET /api/v1/tasks`:**
- **Location**: `city`, `state`, `country` *(applied using `OR` operator)*, `lat`, `long`, `radius` (km)
- **Discovery**: `category`, `search`, `min`, `max`, `startDate`, `endDate`
- **Ownership & Status**: `creatorId`, `acceptedBy`, `status` (`OPEN`, `ACCEPTED`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`, `DISPUTE`)
- **Sorting & Pagination**: `sort_by` (`price_asc`, `price_desc`, `distance_asc`, `distance_desc`, `date_asc`, `date_desc`, `created_at_asc`, `created_at_desc`), `page`, `limit`

</details>

<details>
<summary><strong>3. Feedback (2 endpoints)</strong></summary>

| Method | Endpoint | Auth | Payload / Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/v1/feedback` | Bearer | Submit task-linked rating: `{ taskId, rating (out of 5), comment? }`. |
| `GET` | `/api/v1/feedback/user/:userId` | Bearer | Fetch all feedback for a user. |

</details>

<details>
<summary><strong>4. Task-Linked Messaging & Socket.IO (4 REST endpoints + 4 Socket events)</strong></summary>

| Method | Endpoint | Auth | Payload / Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/v1/messages` | Bearer | Send message: `{ taskId, toUserId, message, attachments?: [url1, url2, ...] }`. |
| `GET` | `/api/v1/messages/:taskId/:toUserId` | Bearer | Paginated messages (`?page=1&limit=30`) returning `{ page, limit, total, hasMore, messages }`. |
| `GET` | `/api/v1/messages/chat-contacts` | Bearer | *(Frontend `chat.js`)* Fetch task-linked chat contacts. |
| `PATCH` | `/api/v1/messages/mark-read/:messageId` | Bearer | *(Frontend `chat.js`)* Mark a message as read. |

**Socket.IO Events (`src/hooks/useChatSocket.js` & `src/context/ChatProvider.jsx`):**
- `join` -> `user._id`
- `send_message` -> `{ ...realMessage, senderId }`
- `receive_message` -> incoming message object
- `typing` -> `{ taskId, senderId, receiverId, start }`

</details>

<details>
<summary><strong>5. Wallet, Transactions & Media Upload (6 endpoints)</strong></summary>

| Method | Endpoint | Auth | Payload / Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/transactions/my` | Bearer | Filterable transaction history (`type`: `TOPUP`, `LOCK`, `RECEIVE`, `RELEASE`, `PAY`, `WITHDRAW`, `REFUND`, `FEE`; `status`: `PENDING`, `SUCCESS`, `FAILED`; `startDate`, `endDate`, `minAmount`, `maxAmount`, `taskId`, `referenceType`, `page`, `limit`). |
| `GET` | `/api/v1/wallets` | Bearer | Get current user's wallet balance & info. |
| `POST` | `/api/v1/wallets/add` | Bearer | Create Razorpay top-up order (`{ amount }`) -> `{ order, transactionId, key }`. |
| `POST` | `/api/v1/wallets/pay` | Bearer | Pay another user for a task: `{ taskId, toUserId, amount, comment? }`. |
| `POST` | `/api/v1/wallets/withdraw` | Bearer | Withdraw wallet to bank: `{ amount, accountNumber, ifscCode, phone, accountHolderName }`. |
| `POST` | `/api/v1/upload` | Bearer | Upload `file` / `files` via `multipart/form-data` -> `[url1, url2, ...]`. |

</details>

<p align="right"><a href="#top">Back to Top</a></p>

---

## Integration Checklist

Tracking how the current frontend (`src/`) aligns with [DailyTag_Docx_backend.pdf](DailyTag_Docx_backend.pdf):

- [x] Firebase Google Sign-In & backend token sync (`POST /api/v1/auth/firebase`)
- [x] Profile fetch & update with avatar cropping (`GET /api/v1/users/me`, `PATCH /api/v1/users`)
- [x] Public & private infinite-scroll task feeds with search & radius filters (`GET /api/v1/tasks`)
- [x] Task creation, acceptance, completion & deletion (`POST /api/v1/tasks`, `PUT .../accept`, `PUT .../complete`, `DELETE /api/v1/tasks/:taskId`)
- [x] Task-linked real-time chat + attachments (`POST /api/v1/messages`, `POST /api/v1/upload`, Socket.IO)
- [x] Wallet balance, transaction list & Razorpay top-up (`GET /api/v1/wallets`, `GET /api/v1/transactions/my`, `POST /api/v1/wallets/add`)
- [ ] Wire task-linked feedback UI (`POST /api/v1/feedback`, `GET /api/v1/feedback/user/:userId`)
- [ ] Wire wallet-to-user payment UI (`payFromWallet` exists in `walletService.js` for `POST /api/v1/wallets/pay`)
- [ ] Wire bank withdrawal UI (`POST /api/v1/wallets/withdraw`)
- [ ] Align path spellings (`tasksService.js` uses `/in-progress` & `/cancel` vs. PDF `/in-progess` & `/cancle`; `chat.js` calls `/messages/${taskId}/${taskId}` vs. PDF `/messages/:taskId/:toUserId`)
- [ ] Enable live browser geolocation in `LocationPicker.jsx` (`"Use current location"` is currently disabled; uses `src/constants/locations.js`)

<p align="right"><a href="#top">Back to Top</a></p>
