document.addEventListener('DOMContentLoaded', function () {
    // DOM Elements
    const searchInput = document.getElementById('search-input');
    const addBtn = document.getElementById('add-btn');
    const menuBtn = document.getElementById('menu');
    const itemList = document.getElementById('bookmark-list');

    // Load bookmarks from localStorage
    let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    let currentFilter = 'all';
    let searchQuery = '';

    // Bookmark class for creating new bookmark objects
    class Bookmark {
        constructor(title, url, category) {
            this.title = title;
            this.url = url;
            this.category = category;
            this.id = Date.now(); // Unique identifier
            this.createdAt = new Date().toISOString();
        }
    }

    /**
     * Save bookmarks to localStorage
     */
    function saveBookmarks() {
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    }

    /**
     * Show toast notification for user feedback
     */
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        toast.textContent = message;
        document.body.appendChild(toast);

        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 10);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => document.body.removeChild(toast), 300);
        }, 3000);
    }

    /**
     * Validate URL format
     */
    function isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    /**
     * Check if bookmark already exists
     */
    function bookmarkExists(url) {
        return bookmarks.some(b => b.url.toLowerCase() === url.toLowerCase());
    }

    /**
     * Create and return HTML for a single bookmark card
     */
    function createBookmarkCard(bookmark, index) {
        const div = document.createElement('div');
        div.className = 'bookmark-card';
        div.setAttribute('data-index', index);
        div.setAttribute('role', 'article');

        const urlDomain = new URL(bookmark.url).hostname;
        const createdDate = new Date(bookmark.createdAt).toLocaleDateString();

        div.innerHTML = `
            <div class="bookmark-content">
                <h3>${escapeHtml(bookmark.title)}</h3>
                <a href="${bookmark.url}" target="_blank" rel="noopener noreferrer" title="${bookmark.url}">
                    🔗 ${urlDomain}
                </a>
                <div class="bookmark-meta">
                    <span class="bookmark-category">${bookmark.category}</span>
                    <span class="bookmark-date">${createdDate}</span>
                </div>
            </div>
            <button class="delete-btn" aria-label="Delete ${bookmark.title}">🗑️ Delete</button>
        `;
        return div;
    }

    /**
     * Escape HTML to prevent XSS
     */
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Show empty state message
     */
    function showEmptyState(message = 'No bookmarks found.') {
        itemList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📚</div>
                <p class="empty-state-title">No Bookmarks Yet</p>
                <p class="empty-state-message">${message}</p>
            </div>
        `;
    }

    /**
     * Filter and display bookmarks based on category and search query
     */
    function displayBookmarks(filter = 'all', search = '') {
        itemList.innerHTML = '';
        currentFilter = filter;
        searchQuery = search.toLowerCase();

        // Update button states for accessibility
        document.querySelectorAll('.menu button').forEach(btn => {
            btn.setAttribute('aria-pressed', btn.id === filter);
        });

        // Filter bookmarks by category
        let filtered = filter === 'all' ? [...bookmarks] : bookmarks.filter(b => b.category === filter);

        // Further filter by search query
        if (search) {
            filtered = filtered.filter(b =>
                b.title.toLowerCase().includes(search) ||
                b.url.toLowerCase().includes(search) ||
                b.category.toLowerCase().includes(search)
            );
        }

        // Display filtered bookmarks or empty state
        if (filtered.length === 0) {
            const message = search
                ? `No bookmarks match "${search}"`
                : `No bookmarks in ${filter} category`;
            showEmptyState(message);
            return;
        }

        filtered.forEach((bookmark) => {
            const actualIndex = bookmarks.indexOf(bookmark);
            const card = createBookmarkCard(bookmark, actualIndex);
            itemList.appendChild(card);
        });

        // Update aria-live region
        itemList.setAttribute('aria-busy', 'false');
    }

    /**
     * Show the add bookmark form modal
     */
    function showAddForm() {
        const form = document.createElement('form');
        form.setAttribute('aria-labelledby', 'form-title');
        form.innerHTML = `
            <h2 id="form-title" style="display: none;">Add New Bookmark</h2>
            <div class="form-group">
                <label for="title">Title</label>
                <input 
                    type="text" 
                    id="title" 
                    placeholder="e.g., GitHub" 
                    required 
                    autocomplete="off"
                    maxlength="100"
                />
            </div>
            <div class="form-group">
                <label for="url">URL</label>
                <input 
                    type="url" 
                    id="url" 
                    placeholder="e.g., https://github.com" 
                    required 
                    autocomplete="off"
                />
                <small class="form-hint">Enter a valid URL (e.g., https://example.com)</small>
            </div>
            <div class="form-group">
                <label for="category">Category</label>
                <select id="category" required>
                    <option value="">Select a category...</option>
                    <option value="work">Work</option>
                    <option value="personal">Personal</option>
                    <option value="others">Others</option>
                </select>
            </div>
            <div class="form-actions">
                <button type="submit" class="btn-submit">✓ Add Bookmark</button>
                <button type="button" id="cancel-btn" class="btn-cancel">✕ Cancel</button>
            </div>
        `;
        document.body.appendChild(form);

        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.addEventListener('click', closeForm);
        document.body.insertBefore(overlay, form);

        /**
         * Close form and overlay
         */
        function closeForm() {
            overlay.remove();
            form.remove();
        }

        // Handle form submission
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const title = form.title.value.trim();
            const url = form.url.value.trim();
            const category = form.category.value;

            // Validate inputs
            if (!title) {
                showToast('Please enter a title', 'error');
                form.title.focus();
                return;
            }

            if (!url) {
                showToast('Please enter a URL', 'error');
                form.url.focus();
                return;
            }

            if (!isValidUrl(url)) {
                showToast('Please enter a valid URL (e.g., https://example.com)', 'error');
                form.url.focus();
                return;
            }

            if (bookmarkExists(url)) {
                showToast('This bookmark already exists', 'warning');
                return;
            }

            if (!category) {
                showToast('Please select a category', 'error');
                form.category.focus();
                return;
            }

            // Add bookmark
            const newBookmark = new Bookmark(title, url, category);
            bookmarks.push(newBookmark);
            saveBookmarks();
            showToast(`✓ Bookmark "${title}" added successfully!`, 'success');
            closeForm();
            displayBookmarks(currentFilter, searchQuery);
        });

        // Handle cancel button
        document.getElementById('cancel-btn').addEventListener('click', closeForm);

        // Close on Escape key
        document.addEventListener('keydown', function handleEscape(e) {
            if (e.key === 'Escape') {
                closeForm();
                document.removeEventListener('keydown', handleEscape);
            }
        });

        // Focus on first input
        form.title.focus();
    }

    /**
     * Delete a bookmark at the given index with confirmation
     */
    function deleteBookmark(index) {
        const bookmark = bookmarks[index];
        if (confirm(`Are you sure you want to delete "${bookmark.title}"?`)) {
            bookmarks.splice(index, 1);
            saveBookmarks();
            showToast(`✓ Bookmark "${bookmark.title}" deleted`, 'success');
            displayBookmarks(currentFilter, searchQuery);
        }
    }

    // ========== EVENT LISTENERS ==========

    // Add bookmark button (Ctrl+N shortcut)
    addBtn.addEventListener('click', showAddForm);
    document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
            e.preventDefault();
            showAddForm();
        }
    });

    // Search input - debounced for performance
    let searchTimeout;
    searchInput.addEventListener('input', function (e) {
        clearTimeout(searchTimeout);
        itemList.setAttribute('aria-busy', 'true');
        searchTimeout = setTimeout(() => {
            displayBookmarks(currentFilter, e.target.value);
        }, 300);
    });

    // Category filter buttons
    menuBtn.addEventListener('click', function (e) {
        if (e.target.tagName === 'BUTTON') {
            displayBookmarks(e.target.id, searchQuery);
        }
    });

    // Delete button - using event delegation
    itemList.addEventListener('click', function (e) {
        if (e.target.classList.contains('delete-btn')) {
            const index = parseInt(e.target.closest('.bookmark-card').getAttribute('data-index'));
            deleteBookmark(index);
        }
    });

    // Keyboard navigation for links
    document.addEventListener('keydown', function (e) {
        if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
            const activeElement = document.activeElement;
            if (activeElement !== searchInput && activeElement.tagName !== 'INPUT') {
                e.preventDefault();
                searchInput.focus();
            }
        }
    });

    // Initial display
    displayBookmarks();
});