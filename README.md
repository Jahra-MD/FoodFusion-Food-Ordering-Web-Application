# 🍔 FoodFusion - Food Ordering Web Application

FoodFusion is a Swiggy-inspired food ordering web application
built using React.js, Redux Toolkit, JavaScript and Tailwind CSS.

The application allows users to explore restaurants, browse
food menus and manage their shopping cart through a modern
and component-based user interface.

## 🚀 Features

- Restaurant discovery and listing
- Restaurant menu browsing
- Category-based food menu display
- Shopping cart management using Redux Toolkit
- Client-side routing using React Router
- Dynamic data fetching and API integration
- Shimmer UI for loading states
- Online and offline status detection
- Global state management
- Reusable React components
- Custom React hooks
- User context management
- Tailwind CSS styling

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| Redux Toolkit | Global state management |
| React Redux | React and Redux integration |
| React Router | Client-side navigation |
| Tailwind CSS | UI styling |
| Parcel | Application bundling |
| REST APIs | Restaurant and menu data |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
FoodFusion/
├── src/
│   ├── components/
│   │   ├── Body.js
│   │   ├── Cart.js
│   │   ├── Header.js
│   │   ├── MenuCategory.js
│   │   ├── RestaurantCard.js
│   │   ├── RestaurantMenu.js
│   │   └── Shimmer.js
│   ├── utils/
│   │   ├── appStore.js
│   │   ├── cartSlice.js
│   │   ├── UserContext.js
│   │   ├── useOnlineStatus.js
│   │   └── useRestaurantMenu.js
│   ├── About.js
│   └── app.js
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Jahra-MD/FoodFusion-Food-Ordering-Web-Application.git
```

### 2. Navigate to the project directory

```bash
cd FoodFusion-Food-Ordering-Web-Application
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npx parcel index.html
```

### 5. Open the application

Visit the local URL displayed in the terminal,
typically http://localhost:1234.

## 🧠 React Concepts Implemented

- Functional components
- JSX
- Props and component composition
- React Hooks
- useState and useEffect
- Custom hooks
- Context API
- Conditional rendering
- Client-side routing
- Redux Toolkit
- Redux slices, actions and reducers
- useSelector and useDispatch
- Component-based architecture
- API integration

## 🔄 State Management

Redux Toolkit is used to manage the shopping cart state
centrally across the application.

The cart slice contains the cart-related state and reducers,
while React Redux connects the store with UI components.

This approach enables predictable state updates and
consistent data sharing across components.


## ⚠️ Disclaimer

This project is developed for educational and portfolio
purposes and is inspired by Swiggy.

It is not affiliated with or endorsed by Swiggy.
All third-party trademarks belong to their respective owners.

External API availability may vary due to CORS restrictions,
authentication requirements or API changes.

## 👩‍💻 Author

**Jahra Mohammed**

Full Stack Developer | React.js | Angular | Node.js | TypeScript

- GitHub: https://github.com/Jahra-MD
- LinkedIn: https://www.linkedin.com/in/mohammed-jahra-sde