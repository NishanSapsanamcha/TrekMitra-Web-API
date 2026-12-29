# TrekMitra frontend

Next.js, Tailwind CSS, react-hook-form and class-validator.

```bash
npm install
npm run dev
```

The app runs on http://localhost:3000.

| Page            | URL                |
| --------------- | ------------------ |
| Homepage        | `/`                |
| Register        | `/register`        |
| Login           | `/login`           |
| Forget password | `/forget-password` |

Form rules live in `lib/dto/`. Forms do not call the backend yet; a valid submit shows an alert.

## Planned features

- User registration and login
- Browse and search treks
- Filter treks by region, difficulty, duration and season
- View trek details, including day-by-day itinerary and altitude
- View trek routes on a map
- Check permit and cost information
- Find places to stay along a route
- Save favourite treks
- Read and add reviews
- Manage trek information through an admin dashboard
