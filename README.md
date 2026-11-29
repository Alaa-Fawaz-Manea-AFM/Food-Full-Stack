# 🍔 Foodie – Full-Stack Food Ordering Platform

A modern and responsive Full-Stack Food Ordering platform built with **Next.js** and **TypeScript**, featuring a multilingual storefront, dynamic food menu, shopping cart management, discount calculations, checkout functionality, order processing, and a comprehensive Admin Dashboard.

## 🌐 Live Demo & Project Links

- **Frontend Application:** [Visit Foodie](https://food-full-stack-wczv.vercel.app/)
- **Backend API:** [Backend Server](https://food-full-stack-nine.vercel.app/)

## ✨ Key Features

- **🌐 Multilingual Experience:** Full Arabic and English support using next-intl, including automatic RTL/LTR layout adjustments.
- **🍔 Dynamic Food Menu:** Browse food products with images, descriptions, pricing, and categories.
- **🔎 Product Categorization:** Browse and filter food products based on their categories.
- **🛒 Shopping Cart Management:** Add and remove products with dynamic cart updates and automatic price calculations.
- **💰 Discount Management:** Calculate product discounts and display the final order amount after applying discounts.
- **💳 Flexible Checkout:** Custom checkout modal supporting Cash on Delivery (COD) and Online Payment options.
- **📦 Order Processing:** Create orders, calculate product prices and discounts, and navigate to dedicated order pages.
- **👑 Admin Dashboard:** Comprehensive dashboard for managing products and categories through CRUD operations.
- **📱 Responsive Design:** Optimized layouts for desktop, tablet, and mobile devices.
- **🔔 User Notifications:** Interactive feedback and notifications using React Toastify.
- **⚡ Centralized API Integration:** Reusable Axios configuration for consistent communication with backend services.

## 🛠️ Technical Stack

### Frontend
- Next.js
- React.js
- TypeScript
- Tailwind CSS
- React Icons
- Axios
- React Toastify

### Backend
- RESTful APIs
- Authentication & Protected Operations
- Server-Side Validation
- Order Processing
- Product & Category Management
- Backend-Based Price & Discount Calculations

### Internationalization
- next-intl
- Arabic & English Localization
- RTL / LTR Layout Support
- Localized Navigation & Routing

### State Management
- React Context API
- React Hooks
- Shared Application State

### Deployment & Tools
- Vercel
- Git & GitHub
- Postman
- Cloudinary

## 📐 Application Architecture

- Designed a modular frontend architecture separating UI components, application state, API communication, and localization.
- Implemented reusable components for products, shopping cart, checkout, and administration.
- Integrated RESTful APIs for product, category, cart, and order management.
- Implemented centralized API communication using Axios.
- Managed shared application state using React Context API and React Hooks.
- Integrated next-intl for multilingual support and RTL/LTR layouts.
- Implemented backend-side order processing and discount calculations.

## 🏗️ Project Architecture

The project follows a modular full-stack architecture, separating the frontend application from backend API services.

### Frontend

- Built with Next.js and React.js using the App Router.
- Developed using TypeScript for type safety.
- Styled with Tailwind CSS for responsive user interfaces.
- Uses React Context API for shared application state management.
- Uses Axios for communication with backend RESTful APIs.
- Integrates React Toastify for notifications and user feedback.
- Uses next-intl for Arabic and English localization.
- Supports RTL and LTR layouts with localized navigation.
- Integrates Cloudinary for image management.
- Uses frontend role configuration to control role-specific Navbar elements.

### Backend

- Provides RESTful APIs for the Food Ordering platform.
- Handles product and category management.
- Processes shopping cart and order operations.
- Handles order creation and discount calculations.
- Performs server-side validation of order data.
- Manages protected administrative operations.
- Handles cart clearing after successful order creation.

## ⚙️ Environment Configuration

Configure the environment variables separately for the backend and frontend applications.

### 1. Backend Environment

Create a `.env` file in the backend project directory:

```env
PORT=
NODE_ENV=production
FRONT_END_URL=
DATABASE_URL=
COOKIE_MAX_AGE1=
JWT_SECRET_KEY=
JWT_EXPIRES_IN=
CLOUDINARY_SECRET_KEY=
```

**Environment Variables:**

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `NODE_ENV` | Application environment |
| `FRONT_END_URL` | Frontend application URL |
| `DATABASE_URL` | Database connection string |
| `COOKIE_MAX_AGE1` | Authentication cookie expiration |
| `JWT_SECRET_KEY` | Secret key used for JWT authentication |
| `JWT_EXPIRES_IN` | JWT token expiration duration |
| `CLOUDINARY_SECRET_KEY` | Private Cloudinary API secret |

### 2. Frontend Environment

Create a `.env.local` file in the frontend project directory:

```env
NEXT_PUBLIC_ROLE_ADMIN=ADMIN

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NEXT_PUBLIC_CLOUDINARY_API_KEY=

API_URL=
NODE_ENV=production
```

**Environment Variables:**

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_ROLE_ADMIN` | Admin role identifier used by the Navbar and frontend role-based UI |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `NEXT_PUBLIC_CLOUDINARY_API_KEY` | Public Cloudinary API key |
| `API_URL` | Backend API URL used by server-side requests |
| `NODE_ENV` | Frontend application environment |

**Important Security Notes:**

- Never expose `JWT_SECRET_KEY` or `CLOUDINARY_SECRET_KEY` in frontend environment variables.
- Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser and should never contain private credentials.
- `NEXT_PUBLIC_ROLE_ADMIN` is intended for frontend UI logic and must not replace backend authorization.
- Keep Cloudinary private credentials on the backend.
- Never commit real `.env` or `.env.local` files to GitHub.
- Configure production environment variables through your deployment provider.

## 💻 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY
```

### 2. Navigate to the Project Directory

```bash
cd foodie
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create the required `.env` and `.env.local` files and configure the environment variables for your backend and frontend applications.

### 5. Start the Backend Server

Navigate to the backend directory and run its configured development script:

```bash
npm run start:dev
```

### 6. Start the Frontend Application

Navigate to the frontend directory and run:

```bash
npm run dev
```

### 7. Open the Application

```text
http://localhost:3000
```

> **Note:** If the frontend and backend are maintained in separate directories or repositories, install dependencies and run the configured scripts independently for each application.

## 🔒 Security

- Secure handling of authentication credentials.
- Protected administrative operations.
- Backend-side validation of order data.
- Server-side calculation of product prices and discounts.
- Centralized API communication.
- Environment variables for sensitive configuration.
- Proper error handling and user feedback.
- Secure cookie configuration for authentication.
- Backend authorization for administrative operations.

## 🚀 Deployment

The project can be deployed using **Vercel**:

- **Frontend Application:** Vercel.
- **Backend API:** Vercel (if configured for backend deployment).

Make sure to configure the required environment variables in the deployment settings for each application.

**Deployment Checklist:**

- Configure the production API URL.
- Add all required environment variables.
- Configure Cloudinary credentials securely.
- Verify Arabic and English localization.
- Test RTL and LTR layouts.
- Verify product and category management.
- Test shopping cart and checkout functionality.
- Verify order creation and discount calculations.
- Test the Admin Dashboard and Navbar role-based UI.

## 👨‍💻 Author

**Alaa Fawaz Manea**

- **GitHub:** [Alaa-Fawaz-Manea-AFM](https://github.com/Alaa-Fawaz-Manea-AFM)
- **LinkedIn:** [Alaa Fawaz Manea](https://linkedin.com/in/alaa-fawaz-manea/)

---

⭐ If you find this project useful, feel free to explore the repository and give it a star!

**Foodie – A Full-Stack Food Ordering Platform built with Next.js, React.js, TypeScript, Tailwind CSS, and next-intl.**
