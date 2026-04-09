from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for Angular frontend

# Configure Gemini AI
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
model = None

if GEMINI_API_KEY:
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        # Try gemini-pro first (most stable), fallback to gemini-1.5-pro if available
        try:
            model = genai.GenerativeModel('gemini-flash-latest')
        except Exception as e:
            # If gemini-pro fails, try gemini-1.5-pro
            try:
                model = genai.GenerativeModel('gemini-1.5-pro')
            except Exception as e2:
                print(f"⚠️ Error initializing Gemini models: {str(e2)}")
                print("⚠️ Please check your API key and available models")
    except Exception as e:
        print(f"⚠️ Error configuring Gemini AI: {str(e)}")
else:
    print("⚠️ GEMINI_API_KEY not found in .env file")

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'AI Email Rewriter API',
        'gemini_configured': model is not None
    }), 200


@app.route('/api/rewrite-email', methods=['POST'])
def rewrite_email():
    """Rewrite email using Gemini AI"""
    try:
        if not model:
            return jsonify({
                'error': 'Gemini AI is not configured. Please set GEMINI_API_KEY in .env file'
            }), 500

        data = request.get_json()
        
        if not data or 'email' not in data:
            return jsonify({
                'error': 'Email content is required'
            }), 400

        original_email = data.get('email', '')
        tone = data.get('tone', 'professional')  # professional, friendly, persuasive, casual
        purpose = data.get('purpose', 'lead_generation')  # lead_generation, follow_up, introduction, etc.
        
        if not original_email.strip():
            return jsonify({
                'error': 'Email content cannot be empty'
            }), 400

        # prompt for Gemini AI
        prompt = f"""Rewrite the following email to make it more effective for {purpose} purposes. 
        The tone should be {tone}. 
        Make it engaging, clear, and action-oriented while maintaining the original intent.
        
        Original email:
        {original_email}
        
        Please provide only the rewritten email without any additional explanation or commentary."""

        # Generate rewritten email using Gemini
        response = model.generate_content(prompt)
        rewritten_email = response.text.strip()

        return jsonify({
            'success': True,
            'original_email': original_email,
            'rewritten_email': rewritten_email,
            'tone': tone,
            'purpose': purpose
        }), 200

    except Exception as e:
        return jsonify({
            'error': f'An error occurred while rewriting the email: {str(e)}'
        }), 500

@app.route('/api/suggest-improvements', methods=['POST'])
def suggest_improvements():
    """Get suggestions for improving email"""
    try:
        if not model:
            return jsonify({
                'error': 'Gemini AI is not configured. Please set GEMINI_API_KEY in .env file'
            }), 500

        data = request.get_json()
        
        if not data or 'email' not in data:
            return jsonify({
                'error': 'Email content is required'
            }), 400

        original_email = data.get('email', '')
        
        if not original_email.strip():
            return jsonify({
                'error': 'Email content cannot be empty'
            }), 400

        # Create prompt for suggestions
        prompt = f"""Analyze the following email and provide specific suggestions to improve it for lead generation in a CRM context. 
        Focus on: clarity, engagement, call-to-action, personalization, and conversion potential.
        
        Email:
        {original_email}
        
        Provide 3-5 specific, actionable suggestions in a bullet-point format."""

        # Generate suggestions using Gemini
        response = model.generate_content(prompt)
        suggestions = response.text.strip()

        return jsonify({
            'success': True,
            'suggestions': suggestions
        }), 200

    except Exception as e:
        return jsonify({
            'error': f'An error occurred while generating suggestions: {str(e)}'
        }), 500


if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    app.run(debug=True, host='0.0.0.0', port=port)

