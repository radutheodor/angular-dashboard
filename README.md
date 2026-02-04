# Angular Charts Application

A modern Angular application that fetches data from various API sources and displays interactive charts using ng2-charts (Chart.js).

## Features

- 📊 Multiple chart types (Bar, Line, Pie)
- 🔄 Real-time data fetching from APIs
- 📱 Responsive design
- ⚡ Fast and lightweight
- 🎨 Beautiful gradient UI
- 🔁 Refresh functionality
- ⚠️ Error handling and loading states
- 🧪 Mock data for testing

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

## Installation

1. **Install Angular CLI globally (if not already installed):**
   ```bash
   npm install -g @angular/cli
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

3. **Install chart library:**
   ```bash
   npm install ng2-charts chart.js
   ```

## Configuration

### Update API Endpoints

Edit `src/app/services/data.service.ts` and replace the mock API URLs with your actual endpoints:

```typescript
private apiUrls = {
  sales: 'https://your-api.com/sales',
  users: 'https://your-api.com/users',
  traffic: 'https://your-api.com/traffic'
};
```

### API Response Format

Make sure your APIs return data in the following format:

**Sales API:**
```json
[
  { "month": "Jan", "amount": 65 },
  { "month": "Feb", "amount": 59 },
  ...
]
```

**Users API:**
```json
[
  { "category": "New Users", "count": 300 },
  { "category": "Returning", "count": 450 },
  ...
]
```

**Traffic API:**
```json
[
  { "source": "Direct", "visits": 120 },
  { "source": "Search", "visits": 190 },
  ...
]
```

## Running the Application

1. **Development server:**
   ```bash
   ng serve
   ```
   Navigate to `http://localhost:4200/`

2. **Production build:**
   ```bash
   ng build --configuration production
   ```
   The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
angular-charts-app/
├── src/
│   └── app/
│       ├── components/
│       │   └── chart-dashboard/
│       │       ├── chart-dashboard.component.ts
│       │       ├── chart-dashboard.component.html
│       │       └── chart-dashboard.component.css
│       ├── services/
│       │   └── data.service.ts
│       ├── app.component.ts
│       ├── app.component.html
│       ├── app.component.css
│       └── app.module.ts
├── package.json
└── README.md
```

## Using Mock Data

The application includes mock data methods that will be used as fallback when API calls fail. This is useful for:
- Development without backend
- Testing
- Demonstrations

To use only mock data, you can modify the service methods to return mock data directly.

## Chart Library Alternatives

While this project uses **ng2-charts**, you can also consider:

### ngx-echarts (Apache ECharts)
```bash
npm install ngx-echarts echarts
```
- More customizable
- Beautiful defaults
- Great for complex visualizations

### ngx-charts
```bash
npm install @swimlane/ngx-charts
```
- Built specifically for Angular
- D3.js based
- Nice animations

## Customization

### Adding New Charts

1. Add chart configuration in `chart-dashboard.component.ts`
2. Add canvas element in `chart-dashboard.component.html`
3. Update data in the `loadAllData()` method

### Styling

Modify `chart-dashboard.component.css` to customize:
- Colors and gradients
- Card layouts
- Spacing and sizing
- Responsive breakpoints

## Troubleshooting

**Charts not displaying:**
- Make sure `provideCharts(withDefaultRegisterables())` is in app.module.ts
- Check browser console for errors
- Verify chart.js and ng2-charts are installed

**API errors:**
- Check CORS settings on your API
- Verify API URLs are correct
- Check network tab in browser DevTools

## License

MIT

## Support

For issues and questions, please refer to:
- [ng2-charts documentation](https://valor-software.com/ng2-charts/)
- [Chart.js documentation](https://www.chartjs.org/)
- [Angular documentation](https://angular.io/)
