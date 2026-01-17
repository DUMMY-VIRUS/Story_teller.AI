"""
Smart Cultural Storyteller - Flask Web Application
AI-powered retelling of folk tales, history, and traditions
"""

from flask import Flask, render_template, jsonify, request, session
import requests
import os
from dotenv import load_dotenv

from stories import (
    get_all_stories,
    get_story_by_id,
    filter_stories,
    get_region_label,
    get_category_label
)

# Load environment variables
load_dotenv()

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'dev-secret-key-change-in-production')

# ============================================
# ROUTES - Pages
# ============================================

@app.route('/')
def index():
    """Main page with story grid."""
    stories = get_all_stories()
    
    # Get filters from query params
    category = request.args.get('category', 'all')
    region = request.args.get('region', 'all')
    
    # Filter stories
    if category != 'all' or region != 'all':
        stories = filter_stories(category=category, region=region)
    
    return render_template(
        'index.html',
        stories=stories,
        current_category=category,
        current_region=region,
        get_region_label=get_region_label,
        get_category_label=get_category_label
    )

# ============================================
# ROUTES - API Endpoints
# ============================================

@app.route('/api/stories')
def api_stories():
    """Get filtered stories as JSON."""
    category = request.args.get('category', 'all')
    region = request.args.get('region', 'all')
    
    stories = filter_stories(category=category, region=region)
    
    # Return minimal data for grid display
    return jsonify([{
        'id': s['id'],
        'title': s['title'],
        'region': s['region'],
        'regionLabel': get_region_label(s['region']),
        'category': s['category'],
        'categoryLabel': get_category_label(s['category']),
        'readTime': s['readTime'],
        'description': s['description'],
        'thumbnail': s['thumbnail']
    } for s in stories])


@app.route('/api/story/<story_id>')
def api_story(story_id):
    """Get full story details by ID."""
    story = get_story_by_id(story_id)
    
    if not story:
        return jsonify({'error': 'Story not found'}), 404
    
    return jsonify({
        'id': story['id'],
        'title': story['title'],
        'region': story['region'],
        'regionLabel': get_region_label(story['region']),
        'category': story['category'],
        'categoryLabel': get_category_label(story['category']),
        'readTime': story['readTime'],
        'description': story['description'],
        'thumbnail': story['thumbnail'],
        'baseStory': story['baseStory'],
        'scenes': story['scenes']
    })


@app.route('/api/generate', methods=['POST'])
def api_generate():
    """Generate AI-retold story using Gemini API."""
    data = request.json
    story_id = data.get('story_id')
    api_key = data.get('api_key')
    
    if not story_id:
        return jsonify({'error': 'Story ID required'}), 400
    
    story = get_story_by_id(story_id)
    if not story:
        return jsonify({'error': 'Story not found'}), 404
    
    if not api_key:
        # Return base story if no API key
        return jsonify({'story': story['baseStory'], 'ai_generated': False})
    
    # Generate with Gemini API
    try:
        prompt = f"""You are a master storyteller. Retell the following cultural story in an engaging, immersive way.

Story: {story['title']}
Region: {story['region']}
Category: {story['category']}

Original story summary:
{story['baseStory'][:500]}...

Instructions:
- Write in a rich, descriptive narrative style
- Include sensory details and vivid imagery
- Maintain cultural authenticity
- Keep the core message and moral intact
- Write approximately 400-600 words
- Use paragraphs to structure the narrative

Retell this story:"""

        response = requests.post(
            f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={api_key}",
            headers={'Content-Type': 'application/json'},
            json={
                'contents': [{'parts': [{'text': prompt}]}],
                'generationConfig': {
                    'temperature': 0.8,
                    'maxOutputTokens': 1024
                }
            },
            timeout=30
        )
        
        if response.status_code != 200:
            return jsonify({'error': 'API request failed', 'story': story['baseStory'], 'ai_generated': False})
        
        result = response.json()
        generated_text = result['candidates'][0]['content']['parts'][0]['text']
        
        return jsonify({'story': generated_text, 'ai_generated': True})
        
    except Exception as e:
        print(f"AI generation error: {e}")
        return jsonify({'error': str(e), 'story': story['baseStory'], 'ai_generated': False})


# ============================================
# ROUTES - Favorites & History (Session-based)
# ============================================

@app.route('/api/favorites', methods=['GET', 'POST', 'DELETE'])
def api_favorites():
    """Manage favorites stored in session."""
    if 'favorites' not in session:
        session['favorites'] = []
    
    if request.method == 'GET':
        return jsonify(session['favorites'])
    
    elif request.method == 'POST':
        data = request.json
        story_id = data.get('story_id')
        if story_id and story_id not in session['favorites']:
            session['favorites'].append(story_id)
            session.modified = True
        return jsonify(session['favorites'])
    
    elif request.method == 'DELETE':
        data = request.json
        story_id = data.get('story_id')
        if story_id and story_id in session['favorites']:
            session['favorites'].remove(story_id)
            session.modified = True
        return jsonify(session['favorites'])


@app.route('/api/history', methods=['GET', 'POST'])
def api_history():
    """Manage history stored in session."""
    if 'history' not in session:
        session['history'] = []
    
    if request.method == 'GET':
        return jsonify(session['history'])
    
    elif request.method == 'POST':
        data = request.json
        story_id = data.get('story_id')
        if story_id:
            # Remove if exists, add to front, limit to 20
            if story_id in session['history']:
                session['history'].remove(story_id)
            session['history'].insert(0, story_id)
            session['history'] = session['history'][:20]
            session.modified = True
        return jsonify(session['history'])


# ============================================
# RUN
# ============================================

if __name__ == '__main__':
    print("🚀 Starting Smart Cultural Storyteller...")
    print("📖 Visit http://127.0.0.1:5000 in your browser")
    app.run(debug=True, port=5000)
