/* ============================================
   SMART CULTURAL STORYTELLER - CLIENT-SIDE JS
   (Flask Python Backend Version)
   ============================================ */

// ============================================
// APPLICATION STATE
// ============================================

let appState = {
    currentStory: null,
    currentMode: 'text',
    currentScene: 0,
    apiKey: localStorage.getItem('gemini_api_key') || '',
    favorites: [],
    history: [],
    speech: null,
    isSpeaking: false
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    setupEventListeners();
    updateApiStatus();
    loadFavoritesAndHistory();
});

// ============================================
// PARTICLES BACKGROUND
// ============================================

function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 15}s`;
        particle.style.animationDuration = `${15 + Math.random() * 10}s`;
        container.appendChild(particle);
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Filter pills - use AJAX for filtering
    document.querySelectorAll('.filter-pill[data-category]').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.filter-pill[data-category]').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            filterStories();
        });
    });

    document.querySelectorAll('.filter-pill[data-region]').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.filter-pill[data-region]').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            filterStories();
        });
    });

    // Hero mode cards
    document.querySelectorAll('.mode-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            appState.currentMode = card.dataset.mode;
        });
    });

    // Settings modal
    document.getElementById('settingsBtn')?.addEventListener('click', () => {
        document.getElementById('settingsModal').classList.add('active');
        document.getElementById('apiKeyInput').value = appState.apiKey;
    });

    document.getElementById('closeSettings')?.addEventListener('click', () => {
        document.getElementById('settingsModal').classList.remove('active');
    });

    document.getElementById('saveApiKey')?.addEventListener('click', saveApiKey);
    document.getElementById('clearApiKey')?.addEventListener('click', clearApiKey);

    // Story modal
    document.getElementById('closeModal')?.addEventListener('click', closeStoryModal);
    document.querySelector('#storyModal .modal-overlay')?.addEventListener('click', closeStoryModal);

    // Mode buttons in story viewer
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => switchStoryMode(btn.dataset.view));
    });

    // Story actions
    document.getElementById('regenerateBtn')?.addEventListener('click', regenerateStory);
    document.getElementById('favoriteBtn')?.addEventListener('click', toggleFavorite);

    // Audio controls
    document.getElementById('playPauseBtn')?.addEventListener('click', toggleAudio);
    document.getElementById('audioSpeed')?.addEventListener('input', (e) => {
        const speed = parseFloat(e.target.value);
        document.querySelector('.speed-label').textContent = `${speed}x`;
        if (appState.speech) {
            appState.speech.rate = speed;
        }
    });

    // Visual navigation
    document.getElementById('prevScene')?.addEventListener('click', prevScene);
    document.getElementById('nextScene')?.addEventListener('click', nextScene);

    // Story card clicks
    document.querySelectorAll('.story-card').forEach(card => {
        card.addEventListener('click', () => openStory(card.dataset.id));
    });
}

// ============================================
// STORY FILTERING (AJAX)
// ============================================

async function filterStories() {
    const category = document.querySelector('.filter-pill[data-category].active')?.dataset.category || 'all';
    const region = document.querySelector('.filter-pill[data-region].active')?.dataset.region || 'all';

    try {
        const response = await fetch(`/api/stories?category=${category}&region=${region}`);
        const stories = await response.json();
        renderStories(stories);
    } catch (error) {
        console.error('Error filtering stories:', error);
        showToast('Failed to filter stories', 'error');
    }
}

function renderStories(stories) {
    const grid = document.getElementById('storiesGrid');
    if (!grid) return;

    grid.innerHTML = stories.map(story => `
        <article class="story-card" data-id="${story.id}">
            <img src="${story.thumbnail}" alt="${story.title}" class="story-card-image" loading="lazy">
            <div class="story-card-content">
                <div class="story-card-badges">
                    <span class="badge region">${story.regionLabel}</span>
                    <span class="badge category">${story.categoryLabel}</span>
                </div>
                <h3 class="story-card-title">${story.title}</h3>
                <p class="story-card-desc">${story.description}</p>
                <div class="story-card-footer">
                    <span class="read-time">🕐 ${story.readTime}</span>
                    <button class="story-card-btn">Explore Story</button>
                </div>
            </div>
        </article>
    `).join('');

    // Re-add click listeners
    document.querySelectorAll('.story-card').forEach(card => {
        card.addEventListener('click', () => openStory(card.dataset.id));
    });
}

// ============================================
// STORY VIEWER
// ============================================

async function openStory(storyId) {
    showLoading(true);

    try {
        const response = await fetch(`/api/story/${storyId}`);
        const story = await response.json();

        if (story.error) {
            showToast(story.error, 'error');
            return;
        }

        appState.currentStory = story;
        appState.currentScene = 0;

        // Update modal content
        document.getElementById('storyTitle').textContent = story.title;
        document.getElementById('storyRegion').textContent = story.regionLabel;
        document.getElementById('storyCategory').textContent = story.categoryLabel;

        // Add to history
        addToHistory(story.id);

        // Show modal
        document.getElementById('storyModal').classList.add('active');
        document.body.style.overflow = 'hidden';

        // Load story content
        await loadStoryContent();

    } catch (error) {
        console.error('Error opening story:', error);
        showToast('Failed to load story', 'error');
    }

    showLoading(false);
}

async function loadStoryContent() {
    const story = appState.currentStory;
    if (!story) return;

    showLoading(true);

    try {
        let storyText;

        if (appState.apiKey) {
            // Use Gemini API for AI-generated content
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    story_id: story.id,
                    api_key: appState.apiKey
                })
            });
            const result = await response.json();
            storyText = result.story;

            if (result.ai_generated) {
                showToast('AI-generated story loaded!', 'success');
            }
        } else {
            // Use base story
            storyText = story.baseStory;
        }

        // Update text mode
        document.getElementById('storyText').innerHTML = formatStoryText(storyText);
        document.getElementById('audioText').textContent = storyText;

        // Update visual mode
        updateVisualMode();

        // Set initial mode
        switchStoryMode(appState.currentMode);

        // Update favorite button
        updateFavoriteButton();

    } catch (error) {
        console.error('Error loading story:', error);
        document.getElementById('storyText').innerHTML = formatStoryText(story.baseStory);
        showToast('Using offline story', 'error');
    }

    showLoading(false);
}

function formatStoryText(text) {
    if (!text) return '';
    const paragraphs = text.split('\n\n');
    return paragraphs.map((p, i) => {
        if (i === 0 && p.length > 0) {
            return `<p><span class="highlight">${p.charAt(0)}</span>${p.slice(1)}</p>`;
        }
        return `<p>${p}</p>`;
    }).join('');
}

function switchStoryMode(mode) {
    appState.currentMode = mode;

    // Update mode buttons
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === mode);
    });

    // Update mode views
    document.querySelectorAll('.story-mode').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(`${mode}Mode`)?.classList.add('active');

    // Stop audio if switching away from audio mode
    if (mode !== 'audio' && appState.isSpeaking) {
        stopAudio();
    }
}

function closeStoryModal() {
    document.getElementById('storyModal').classList.remove('active');
    document.body.style.overflow = '';
    stopAudio();
    appState.currentStory = null;
}

function showLoading(show) {
    document.getElementById('loadingState')?.classList.toggle('active', show);
}

// ============================================
// AI REGENERATION
// ============================================

async function regenerateStory() {
    if (!appState.currentStory) return;

    if (!appState.apiKey) {
        showToast('Add an API key to regenerate stories with AI', 'error');
        return;
    }

    await loadStoryContent();
    showToast('Story retold with a fresh perspective!', 'success');
}

// ============================================
// AUDIO CONTROLS
// ============================================

function toggleAudio() {
    if (appState.isSpeaking) {
        stopAudio();
    } else {
        playAudio();
    }
}

function playAudio() {
    const text = document.getElementById('audioText')?.textContent;
    if (!text) return;

    stopAudio();

    appState.speech = new SpeechSynthesisUtterance(text);
    appState.speech.rate = parseFloat(document.getElementById('audioSpeed')?.value || 1);
    appState.speech.pitch = 1;

    // Try to get a good voice
    const voices = speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Female')) ||
        voices.find(v => v.lang.startsWith('en'));
    if (preferredVoice) {
        appState.speech.voice = preferredVoice;
    }

    appState.speech.onend = () => {
        appState.isSpeaking = false;
        updateAudioUI();
    };

    speechSynthesis.speak(appState.speech);
    appState.isSpeaking = true;
    updateAudioUI();
}

function stopAudio() {
    speechSynthesis.cancel();
    appState.isSpeaking = false;
    appState.speech = null;
    updateAudioUI();
}

function updateAudioUI() {
    const playIcon = document.querySelector('.play-icon');
    const pauseIcon = document.querySelector('.pause-icon');
    const visualizer = document.getElementById('audioVisualizer');

    if (appState.isSpeaking) {
        if (playIcon) playIcon.style.display = 'none';
        if (pauseIcon) pauseIcon.style.display = 'inline';
        visualizer?.classList.remove('paused');
    } else {
        if (playIcon) playIcon.style.display = 'inline';
        if (pauseIcon) pauseIcon.style.display = 'none';
        visualizer?.classList.add('paused');
    }
}

// ============================================
// VISUAL MODE
// ============================================

function updateVisualMode() {
    const story = appState.currentStory;
    if (!story || !story.scenes) return;

    const scene = story.scenes[appState.currentScene];

    // Use placeholder images
    const placeholderImages = [
        'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=400&fit=crop'
    ];

    const sceneImage = document.getElementById('sceneImage');
    const sceneCaption = document.getElementById('sceneCaption');
    const sceneCounter = document.getElementById('sceneCounter');

    if (sceneImage) sceneImage.src = story.thumbnail || placeholderImages[appState.currentScene % placeholderImages.length];
    if (sceneCaption) sceneCaption.textContent = scene.caption;
    if (sceneCounter) sceneCounter.textContent = `${appState.currentScene + 1} / ${story.scenes.length}`;

    // Update navigation buttons
    const prevBtn = document.getElementById('prevScene');
    const nextBtn = document.getElementById('nextScene');
    if (prevBtn) prevBtn.disabled = appState.currentScene === 0;
    if (nextBtn) nextBtn.disabled = appState.currentScene === story.scenes.length - 1;
}

function prevScene() {
    if (appState.currentScene > 0) {
        appState.currentScene--;
        updateVisualMode();
    }
}

function nextScene() {
    const story = appState.currentStory;
    if (story && appState.currentScene < story.scenes.length - 1) {
        appState.currentScene++;
        updateVisualMode();
    }
}

// ============================================
// FAVORITES & HISTORY
// ============================================

async function loadFavoritesAndHistory() {
    try {
        const [favResponse, histResponse] = await Promise.all([
            fetch('/api/favorites'),
            fetch('/api/history')
        ]);
        appState.favorites = await favResponse.json();
        appState.history = await histResponse.json();
    } catch (error) {
        // Use localStorage as fallback
        appState.favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        appState.history = JSON.parse(localStorage.getItem('story_history') || '[]');
    }
}

async function toggleFavorite() {
    const story = appState.currentStory;
    if (!story) return;

    const isFavorite = appState.favorites.includes(story.id);

    try {
        await fetch('/api/favorites', {
            method: isFavorite ? 'DELETE' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ story_id: story.id })
        });

        if (isFavorite) {
            appState.favorites = appState.favorites.filter(id => id !== story.id);
            showToast('Removed from favorites', 'success');
        } else {
            appState.favorites.push(story.id);
            showToast('Added to favorites! ❤️', 'success');
        }

        // Also save to localStorage as backup
        localStorage.setItem('favorites', JSON.stringify(appState.favorites));
        updateFavoriteButton();

    } catch (error) {
        console.error('Error updating favorites:', error);
        showToast('Failed to update favorites', 'error');
    }
}

function updateFavoriteButton() {
    const btn = document.getElementById('favoriteBtn');
    const story = appState.currentStory;
    if (!story || !btn) return;

    const isFavorite = appState.favorites.includes(story.id);
    btn.innerHTML = isFavorite ? '<span>💔</span> Unfavorite' : '<span>❤️</span> Favorite';
}

async function addToHistory(storyId) {
    try {
        await fetch('/api/history', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ story_id: storyId })
        });

        // Update local state
        appState.history = appState.history.filter(id => id !== storyId);
        appState.history.unshift(storyId);
        appState.history = appState.history.slice(0, 20);

        localStorage.setItem('story_history', JSON.stringify(appState.history));

    } catch (error) {
        console.error('Error updating history:', error);
    }
}

// ============================================
// SETTINGS
// ============================================

function saveApiKey() {
    const key = document.getElementById('apiKeyInput')?.value.trim();
    appState.apiKey = key;
    localStorage.setItem('gemini_api_key', key);
    updateApiStatus();
    showToast('API key saved successfully!', 'success');
    document.getElementById('settingsModal')?.classList.remove('active');
}

function clearApiKey() {
    appState.apiKey = '';
    localStorage.removeItem('gemini_api_key');
    const input = document.getElementById('apiKeyInput');
    if (input) input.value = '';
    updateApiStatus();
    showToast('API key cleared', 'success');
}

function updateApiStatus() {
    const status = document.getElementById('apiStatus');
    if (!status) return;

    const hasKey = !!appState.apiKey;

    status.classList.toggle('connected', hasKey);
    const statusText = status.querySelector('.status-text');
    if (statusText) {
        statusText.textContent = hasKey
            ? 'AI Mode (Gemini Connected)'
            : 'Demo Mode (No API Key)';
    }
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✓' : '⚠'}</span> ${message}`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// INITIALIZE SPEECH SYNTHESIS VOICES
// ============================================

if (typeof speechSynthesis !== 'undefined') {
    speechSynthesis.onvoiceschanged = () => {
        // Voices are now loaded
    };
}
