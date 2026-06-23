# Digital Clock - Multiple Time Zones

A beautiful, real-time digital clock that displays the current time in different time zones around the world.

## Features

✨ **Key Features:**
- 📍 Real-time clock display for 8 major cities worldwide
- 🌍 Displays time zones: New York, London, Tokyo, Dubai, Sydney, Singapore, Paris, Los Angeles
- 🕐 Shows local time with automatic timezone detection
- 📅 Displays current date
- 📱 Fully responsive design (works on desktop, tablet, and mobile)
- 🎨 Beautiful gradient UI with smooth animations
- ⚡ Updates every second automatically

## Time Zones Included

1. **New York** - America/New_York (UTC-5/-4)
2. **London** - Europe/London (UTC+0/+1)
3. **Tokyo** - Asia/Tokyo (UTC+9)
4. **Dubai** - Asia/Dubai (UTC+4)
5. **Sydney** - Australia/Sydney (UTC+10/+11)
6. **Singapore** - Asia/Singapore (UTC+8)
7. **Paris** - Europe/Paris (UTC+1/+2)
8. **Los Angeles** - America/Los_Angeles (UTC-8/-7)

## How to Use

1. Open `index.html` in your web browser
2. The clock will automatically display the current time in all time zones
3. Your local time and timezone will be shown at the bottom

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and responsive design
- `script.js` - JavaScript logic for time zone conversion and updates

## Technical Details

### Technologies Used
- HTML5
- CSS3 (Flexbox, Grid, Gradients, Animations)
- JavaScript (Intl API for timezone conversion)

### How It Works

The clock uses the JavaScript `Intl.DateTimeFormat` API to convert the current time to different time zones:

```javascript
const timeInTimezone = new Date(
    now.toLocaleString('en-US', { timeZone: timezone })
);
```

This approach:
- Doesn't require external libraries
- Uses the browser's built-in timezone database
- Automatically handles daylight saving time (DST)
- Works offline

## Browser Compatibility

✅ Chrome/Edge (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Add More Time Zones

Edit the `timeZones` array in `script.js`:

```javascript
const timeZones = [
    { id: 'your-id', timezone: 'Region/City', name: 'Display Name' },
    // ...
];
```

Then add a corresponding HTML card:

```html
<div class="clock-card">
    <h2 class="timezone">Display Name</h2>
    <div class="time" id="your-id">--:--:--</div>
    <p class="timezone-code">Region/City (UTC+X)</p>
</div>
```

### Change Colors

Modify the CSS variables in `styles.css`:

```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## License

Free to use and modify.
