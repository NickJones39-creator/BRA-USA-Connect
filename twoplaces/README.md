# TwoPlaces

A minimal Next.js application for saving and comparing two city names. Built with TypeScript, Tailwind CSS, and modern web technologies.

## Features

- 🏙️ **Two City Inputs** - Enter and save two city names (Place A and Place B)
- 💾 **LocalStorage Persistence** - Your city choices are saved and reload on refresh
- ✅ **Form Validation** - Uses Zod for input validation
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 🌙 **Dark Mode Support** - Automatically adapts to system preferences
- ⚡ **Fast & Lightweight** - Built with Next.js App Router

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Validation**: Zod
- **Date/Time**: Luxon (ready for future features)

## Getting Started

### Prerequisites

- Node.js 20.9.0 or higher (recommended)

### Installation

1. Navigate to the project directory:
   ```bash
   cd twoplaces
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Enter a city name in the **Place A** input
2. Enter another city name in the **Place B** input
3. Click the **Save** button
4. Your cities are now saved in localStorage
5. Refresh the page - your cities will still be there!

## Project Structure

```
twoplaces/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   └── CityForm.tsx        # City input form with localStorage
├── public/                 # Static assets
└── package.json            # Dependencies
```

## Key Features Explained

### LocalStorage Persistence

The app automatically saves your city choices to the browser's localStorage:

```typescript
// Saved on clicking "Save"
localStorage.setItem('twoplaces_cities', JSON.stringify({ placeA, placeB }))

// Loaded on page refresh
const stored = localStorage.getItem('twoplaces_cities')
```

### Zod Validation

Input validation ensures city names are valid:

```typescript
const citySchema = z.object({
  placeA: z.string().min(1, 'Place A is required').max(100, 'Place A is too long'),
  placeB: z.string().min(1, 'Place B is required').max(100, 'Place B is too long'),
})
```

### Responsive Design

The UI is fully responsive and works on all screen sizes, from mobile to desktop.

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Future Enhancements

Ideas for extending TwoPlaces:

- [ ] Add city comparison data (population, weather, timezone)
- [ ] Use Luxon to display and compare timezones
- [ ] Add city search with autocomplete
- [ ] Show city images or maps
- [ ] Compare cost of living, weather patterns
- [ ] Add more than two cities
- [ ] Export comparison as PDF
- [ ] Share comparison via URL

## Dependencies

- **next** - React framework
- **react** & **react-dom** - UI library
- **typescript** - Type safety
- **tailwindcss** - Utility-first CSS
- **zod** - Schema validation
- **luxon** - Date/time manipulation (ready for future use)

## License

MIT

---

Built with ❤️ using Next.js and Tailwind CSS
