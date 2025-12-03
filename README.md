# Bookmark Manager

A clean and simple web application that helps you save, organize, and find your favorite website links in one place.

## What It Does

This bookmark manager lets you:
- Save bookmarks with a title, URL, and category
- Search through all your bookmarks by title, website, or category
- Sort bookmarks into categories (Work, Personal, Others, or all)
- Delete bookmarks you no longer need
- See all your bookmarks organized in a clean, easy-to-read list

## Features

### Save Your Links
- Add new bookmarks with a title and website URL
- Organize each bookmark into a category
- See the date when you saved each bookmark
- Display shows the website domain for quick recognition

### Search and Filter
- Use the search box to find bookmarks by title, URL, or category
- Filter bookmarks by category using buttons (All, Work, Personal, Others)
- Search results update as you type
- Works across all categories at once

### Keyboard Shortcuts
- Press `Ctrl+N` (or `Cmd+N` on Mac) to quickly add a new bookmark
- Press `/` to focus on the search box from anywhere on the page
- Press `Escape` to close the bookmark form

### Safety Features
- Prevents you from saving the same website twice
- Checks that URLs are valid before saving
- Asks you to confirm before deleting a bookmark
- Shows clear error messages if something goes wrong
- Protects against harmful code injection

### Visual Feedback
- Toast notifications confirm when you add or delete bookmarks
- Empty state message when you have no bookmarks in a category
- Smooth animations for all actions
- Color-coded category badges
- Hover effects on buttons and bookmark cards

## How to Use

### Adding a Bookmark
1. Click the "Add Bookmark" button or press `Ctrl+N`
2. Enter the website title (what you want to call it)
3. Enter the full website URL (like https://github.com)
4. Choose a category
5. Click "Add Bookmark" to save it

### Finding Bookmarks
1. Use the search box at the top to search by title or website
2. Click category buttons on the left to show only bookmarks in that category
3. Click "All" to see all your bookmarks

### Removing Bookmarks
1. Find the bookmark you want to delete
2. Click the "Delete" button on that bookmark
3. Confirm that you want to delete it
4. The bookmark will be removed

## Technical Details

### What You Need
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or account needed

### How Your Data is Saved
- All your bookmarks are saved locally in your browser
- Your bookmarks stay only on your computer, not uploaded anywhere
- Data stays saved even if you close the browser
- Clearing your browser cache will delete your bookmarks

### Browser Support
Works on:
- Google Chrome
- Mozilla Firefox
- Apple Safari
- Microsoft Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Files Included

- `index.html` - The main page structure and layout
- `style.css` - Visual styling and animations
- `script.js` - The code that makes everything work
- `README.md` - This file with instructions

## Getting Started

1. Open `index.html` in your web browser
2. Click "Add Bookmark" to save your first link
3. Start organizing your bookmarks

## Tips for Best Results

- Use clear, simple titles for your bookmarks so they are easy to find
- Use proper categories to keep things organized
- Search regularly for bookmarks instead of scrolling through long lists
- Check your browser settings if bookmarks disappear (clearing cache removes them)

## Known Limitations

- Bookmarks only save in the browser where you created them (not synced across devices)
- If you use private/incognito browsing mode, bookmarks may not save
- Bookmarks are lost if you clear your browser's stored data

## Future Ideas

Possible features that could be added:
- Import/export bookmarks to backup or share
- Edit existing bookmarks without deleting and re-adding
- Add more categories or custom categories
- Sort bookmarks by date or name
- Add notes or descriptions to bookmarks
- Change the color theme

## Troubleshooting

### Bookmarks disappeared
Check if you cleared your browser cache or data. Bookmarks saved in private mode may also disappear.

### Cannot add a bookmark
Make sure:
- You entered a title
- You entered a complete URL (like https://example.com)
- You selected a category
- The URL is not already saved

### Search not finding a bookmark
The search looks for text in the title, URL, and category. Make sure:
- The bookmark is in the category you are searching
- You spelled the search correctly
- The bookmark has not been deleted

### Bookmarks not saving after I close the browser
Try a different browser or check your browser settings. Some browsers set to delete data on exit may affect this.

## Support

If you find an issue or have a suggestion, you can:
- Check that you are using a modern, updated web browser
- Try the same action in a different browser to see if the issue continues
- Clear your browser cache if bookmarks keep disappearing

---

**Version:** 1.0  
**Last Updated:** December 2025  
**License:** Free to use and modify
