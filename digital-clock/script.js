// Time zones to display
const timeZones = [
    { id: 'ny-time', timezone: 'America/New_York', name: 'New York' },
    { id: 'london-time', timezone: 'Europe/London', name: 'London' },
    { id: 'tokyo-time', timezone: 'Asia/Tokyo', name: 'Tokyo' },
    { id: 'dubai-time', timezone: 'Asia/Dubai', name: 'Dubai' },
    { id: 'sydney-time', timezone: 'Australia/Sydney', name: 'Sydney' },
    { id: 'singapore-time', timezone: 'Asia/Singapore', name: 'Singapore' },
    { id: 'paris-time', timezone: 'Europe/Paris', name: 'Paris' },
    { id: 'la-time', timezone: 'America/Los_Angeles', name: 'Los Angeles' }
];

// Function to format time with leading zeros
function formatTime(date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
}

// Function to format date
function formatDate(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

// Function to get timezone offset string
function getTimezoneOffset(timezone) {
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        timeZoneName: 'shortOffset'
    });
    const parts = formatter.formatToParts(new Date());
    const tzNamePart = parts.find(p => p.type === 'timeZoneName');
    return tzNamePart ? tzNamePart.value : '';
}

// Function to update all clocks
function updateClocks() {
    const now = new Date();
    
    // Update time zone clocks
    timeZones.forEach(({ id, timezone }) => {
        const element = document.getElementById(id);
        if (element) {
            try {
                const timeInTimezone = new Date(now.toLocaleString('en-US', { timeZone: timezone }));
                element.textContent = formatTime(timeInTimezone);
            } catch (e) {
                element.textContent = 'Error';
                console.error(`Error getting time for ${timezone}:`, e);
            }
        }
    });
    
    // Update local time
    const localTimeElement = document.getElementById('local-time');
    const localTzElement = document.getElementById('local-timezone');
    const localDateElement = document.getElementById('local-date');
    
    if (localTimeElement) {
        localTimeElement.textContent = formatTime(now);
    }
    
    if (localTzElement) {
        try {
            const localTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
            const offset = getTimezoneOffset(localTimezone);
            localTzElement.textContent = `${localTimezone} ${offset}`;
        } catch (e) {
            localTzElement.textContent = 'Timezone: Unable to detect';
        }
    }
    
    if (localDateElement) {
        localDateElement.textContent = formatDate(now);
    }
}

// Update clocks immediately on page load
updateClocks();

// Update clocks every second
setInterval(updateClocks, 1000);

// Also update when tab becomes visible (in case browser was minimized)
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        updateClocks();
    }
});