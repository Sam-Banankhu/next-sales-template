```
app
├── (auth)
│   ├── layout.tsx                // Auth layout (minimal, no sidebar)
│   ├── login
│   │   └── page.tsx              // Login page
│   ├── signup-admin
│   │   └── page.tsx              // Admin signup (restricted, for initial setup)
│   ├── password-reset-request
│   │   └── page.tsx              // Request password reset
│   ├── password-reset-verify
│   │   └── page.tsx              // Verify OTP for reset
│   ├── password-reset-complete
│   │   └── page.tsx              // Complete password reset
│   └── profile
│       └── page.tsx              // User profile (post-login, but under auth for self-management)
├── dashboard
│   ├── layout.tsx                // Dashboard layout (with sidebar, navbar, etc.)
│   ├── page.tsx                  // Dashboard home (role-based overview)
│   ├── users                     // User management (admin only)
│   │   ├── page.tsx              // List users
│   │   ├── create
│   │   │   └── page.tsx          // Create new user
│   │   └── [id]
│   │       ├── page.tsx          // User detail/view
│   │       └── edit
│   │           └── page.tsx      // Edit user
│   ├── locations                 // Location hierarchy management (admin/sales_manager)
│   │   ├── regions
│   │   │   ├── page.tsx          // List regions
│   │   │   ├── create
│   │   │   │   └── page.tsx      // Create region
│   │   │   └── [id]
│   │   │       ├── page.tsx      // Region detail
│   │   │       └── edit
│   │   │           └── page.tsx  // Edit region
│   │   ├── depots
│   │   │   ├── page.tsx          // List depots
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx
│   │   │       └── edit
│   │   │           └── page.tsx
│   │   ├── districts
│   │   │   ├── page.tsx
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx
│   │   │       └── edit
│   │   │           └── page.tsx
│   │   ├── trading-centres
│   │   │   ├── page.tsx
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx
│   │   │       └── edit
│   │   │           └── page.tsx
│   │   ├── routes
│   │   │   ├── page.tsx
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx
│   │   │       └── edit
│   │   │           └── page.tsx
│   │   └── shops
│   │       ├── page.tsx
│   │       ├── create
│   │       │   └── page.tsx
│   │       └── [id]
│   │           ├── page.tsx
│   │           └── edit
│   │               └── page.tsx
│   ├── teams                     // Team management (admin/sales_manager)
│   │   ├── sales-managers
│   │   │   ├── page.tsx          // List sales managers
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx
│   │   │       └── edit
│   │   │           └── page.tsx
│   │   ├── merchandisers
│   │   │   ├── page.tsx
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx
│   │   │       └── edit
│   │   │           └── page.tsx
│   │   └── finance
│   │       ├── page.tsx          // List finance users
│   │       ├── create
│   │       │   └── page.tsx
│   │       └── [id]
│   │           ├── page.tsx
│   │           └── edit
│   │               └── page.tsx
│   ├── assignments               // Assignments (sales_manager/finance)
│   │   ├── depot-assignments
│   │   │   ├── page.tsx          // List depot assignments
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx
│   │   │       └── edit
│   │   │           └── page.tsx
│   │   ├── shop-assignments
│   │   │   ├── page.tsx          // List shop assignments (merchandiser)
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx
│   │   │       └── edit
│   │   │           └── page.tsx
│   │   └── manager-assignments   // Sales manager to merchandiser, etc.
│   │       ├── page.tsx
│   │       ├── create
│   │       │   └── page.tsx
│   │       └── [id]
│   │           ├── page.tsx
│   │           └── edit
│   │               └── page.tsx
│   ├── credits                   // Credit management (finance/sales_manager)
│   │   ├── requests
│   │   │   ├── page.tsx          // List credit requests
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx      // View request
│   │   │       └── approve
│   │   │           └── page.tsx  // Approve/reject form
│   │   └── limits
│   │       ├── page.tsx          // Shop credit limits overview
│   │       └── [shopId]
│   │           └── page.tsx      // Shop-specific credit details
│   ├── products                  // Product catalog (admin/finance)
│   │   ├── our-products
│   │   │   ├── page.tsx          // List CP products
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx
│   │   │       └── edit
│   │   │           └── page.tsx
│   │   ├── competitor-products
│   │   │   ├── page.tsx
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx
│   │   │       └── edit
│   │   │           └── page.tsx
│   │   └── shop-allowed
│   │       ├── page.tsx          // List shop allowed products
│   │       └── [shopId]
│   │           └── page.tsx      // Shop-specific allowed products
│   ├── surveys                   // Survey templates (admin)
│   │   ├── templates
│   │   │   ├── page.tsx          // List templates
│   │   │   ├── create
│   │   │   │   └── page.tsx
│   │   │   └── [id]
│   │   │       ├── page.tsx
│   │   │       └── edit
│   │   │           └── page.tsx
│   │   └── completed
│   │       ├── page.tsx          // List completed surveys
│   │       └── [id]
│   │           └── page.tsx      // View completed survey
│   ├── visits                    // Visits management (sales_manager/merchandiser)
│   │   ├── sales-manager
│   │   │   ├── cycles
│   │   │   │   ├── page.tsx      // List cycles
│   │   │   │   └── [id]
│   │   │   │       └── page.tsx  // Cycle detail
│   │   │   ├── route-visits
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]
│   │   │   │       └── page.tsx
│   │   │   └── shop-visits
│   │   │       ├── page.tsx
│   │   │       └── [id]
│   │   │           └── page.tsx  // Shop visit detail with survey
│   │   └── merchandiser
│   │       ├── cycles
│   │       │   ├── page.tsx
│   │       │   └── [id]
│   │       │       └── page.tsx
│   │       ├── shop-visits
│   │       │   ├── page.tsx
│   │       │   └── [id]
│   │       │       └── page.tsx
│   │       └── stock-movements
│   │           ├── page.tsx      // List stock movements
│   │           └── [id]
│   │               └── page.tsx  // Movement detail
│   ├── orders                    // Order overview (finance/sales_manager/merchandiser view-only)
│   │   ├── page.tsx              // List orders
│   │   └── [id]
│   │       └── page.tsx          // Order detail
│   └── notifications
│       └── page.tsx              // User notifications
├── api                           // Route handlers (proxy to backend if needed)
│   └── auth
│       └── route.ts              // Example: proxy login to backend
├── layout.tsx                    // Root layout
└── page.tsx                      // Landing page (redirect to login)

components
├── ui                            // Reusable UI components (e.g., from shadcn-ui)
│   ├── button.tsx
│   ├── table.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── form.tsx
│   └── ...                       // Others: dialog, dropdown, etc.
├── layout
│   ├── sidebar.tsx               // Role-based sidebar navigation
│   ├── navbar.tsx                // Top navbar with user menu
│   └── footer.tsx                // Optional footer
├── auth
│   ├── login-form.tsx            // Login form component
│   ├── signup-form.tsx           // Signup form
│   └── password-reset-form.tsx   // Reset forms
├── dashboard
│   ├── overview-chart.tsx        // Dashboard charts (e.g., sales, visits)
│   ├── data-table.tsx            // Reusable data table with sorting/pagination
│   └── filters.tsx               // Common filters (date, status, etc.)
├── forms                         // Complex forms
│   ├── user-form.tsx             // Create/edit user
│   ├── location-form.tsx         // Generic for regions/depots/etc.
│   ├── assignment-form.tsx
│   ├── credit-request-form.tsx
│   ├── product-form.tsx
│   ├── survey-template-form.tsx
│   ├── visit-form.tsx            // For check-in/out, notes
│   └── stock-movement-form.tsx
└── shared
    ├── error-boundary.tsx        // Error handling
    ├── loading-spinner.tsx
    └── role-guard.tsx            // Component to guard routes by role

hooks
├── use-auth.ts                   // Auth state, login/logout
├── use-query-params.ts           // For filters/sorting
├── use-role.ts                   // Get current user role
└── use-mock-data.ts              // For dummy data in prototypes

lib
├── api-client.ts                 // Axios/fetch wrapper for backend API
├── auth.ts                       // Token management, interceptors
├── utils.ts                      // General utilities (formatting, etc.)
└── constants.ts                  // Enums, roles, statuses from backend

types
├── index.ts                      // Global types
├── auth.ts                       // LoginResponse, UserProfileResponse, etc.
├── user.ts                       // User types from schemas
├── location.ts                   // Region, Depot, etc.
├── team.ts                       // SalesManager, Merchandiser, etc.
├── assignment.ts
├── credit.ts
├── product.ts
├── survey.ts
├── visit.ts
└── order.ts

public                            // Static assets
├── images
│   └── logo.png
└── favicon.ico

constants
├── roles.ts                      // UserRolesEnum values
├── statuses.ts                   // VisitStatusEnum, OrderStatusEnum, etc.
└── navigation.ts                 // Role-based nav items

styles
└── globals.css                   // Tailwind setup

tailwind.config.js                // Tailwind config
postcss.config.js
next.config.js                    // Next.js config (e.g., env vars for backend URL)
```

### Explanation of Folder Structure and Design Principles
- **App Router (Next.js 16+)**: Uses the App Router for server-side rendering, suspense, and streaming. Routes are grouped by feature (e.g., `/dashboard/locations/regions`) for scalability. Parallel routes or intercepting routes can be added later for modals/popups.
- **Role-Based Access**: The `sidebar.tsx` and `role-guard.tsx` ensure content is hidden/filtered by role (e.g., admin sees all, sales_manager sees assignments/visits, finance sees credits/orders, merchandiser sees visits/stock).
- **Scalability**: 
  - Feature-based organization (e.g., `locations`, `teams`) allows easy addition of sub-features.
  - Dynamic routes `[id]` for details/edit.
  - Reusable components (e.g., `data-table.tsx` for lists, `form.tsx` for CRUD).
  - Hooks for state management (e.g., `use-auth.ts` integrates with backend auth).
- **Prototyping with Dummies**: For non-auth pages, use mock data via `use-mock-data.ts` hook (e.g., static JSON mimicking backend responses). Auth integrates with real backend (`/api/v1/auth/login` via `api-client.ts` proxy).
- **UI Library**: Assumes shadcn-ui or similar for components (tables, forms) – install via `npx shadcn-ui@latest add`. Tailwind for styling.
- **Security/Good Practices**: 
  - Auth: JWT cookies for access/refresh tokens (set in login response).
  - Error handling: Use `error-boundary.tsx`.
  - Types: Strongly typed with TypeScript, mirroring backend schemas.
  - No teleseller UI: Excluded teleseller-specific routes (e.g., no `/teams/telesellers` or `/calls`).
- **Development Flow**: 
  - Login hits real backend.
  - Post-login, redirect to `/dashboard` (role-based).
  - Other pages use dummies (e.g., hard-coded arrays for lists) until full backend integration.

This structure follows SOLID principles (single responsibility per feature/folder) and is easy to extend (e.g., add search, maps for locations). If needed, I can provide code snippets for key files like `login/page.tsx` or `use-auth.ts`.