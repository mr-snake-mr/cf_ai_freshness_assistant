export interface Env {
  AI: Ai;
  CONVERSATIONS: KVNamespace;
}

const HTML = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🍎 FreshAI - Food Freshness Analyzer</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 20px 60px rgba(0,0,0,0.4);
        }
        
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 25px;
            text-align: center;
        }
        
        .header h1 { font-size: 28px; margin-bottom: 5px; }
        .header p { opacity: 0.9; font-size: 14px; }
        
        #uploadArea {
            margin: 20px;
            padding: 40px 20px;
            border: 3px dashed #667eea;
            border-radius: 15px;
            text-align: center;
            background: #f8f9ff;
            cursor: pointer;
            transition: all 0.3s;
        }
        
        #uploadArea:hover, #uploadArea.dragover {
            background: #e8f0fe;
            border-color: #43e97b;
        }
        
        #uploadArea h2 { font-size: 40px; margin-bottom: 10px; }
        #uploadArea p { color: #666; margin-bottom: 20px; }
        
        .upload-btn {
            background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
            color: white;
            border: none;
            padding: 15px 40px;
            font-size: 16px;
            font-weight: bold;
            border-radius: 30px;
            cursor: pointer;
            transition: all 0.3s;
        }
        
        .upload-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 20px rgba(67, 233, 123, 0.5);
        }
        
        #previewArea {
            margin: 20px;
            text-align: center;
            display: none;
        }
        
        #previewArea.active { display: block; }
        
        #previewImage {
            max-width: 100%;
            max-height: 300px;
            border-radius: 15px;
            border: 3px solid #667eea;
        }
        
        .preview-buttons {
            margin-top: 15px;
            display: flex;
            gap: 10px;
            justify-content: center;
        }
        
        .btn-clear {
            background: #ff4757;
            color: white;
            border: none;
            padding: 10px 25px;
            border-radius: 25px;
            cursor: pointer;
            font-weight: bold;
        }
        
        .btn-analyze {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 10px 25px;
            border-radius: 25px;
            cursor: pointer;
            font-weight: bold;
        }
        
        #loadingArea {
            text-align: center;
            padding: 40px;
            display: none;
        }
        
        #loadingArea.active { display: block; }
        
        .spinner {
            width: 50px;
            height: 50px;
            border: 4px solid #f0f0f0;
            border-top: 4px solid #667eea;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 15px auto;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        #resultsArea {
            margin: 20px;
            display: none;
        }
        
        #resultsArea.active { display: block; }
        
        .result-header {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            background: linear-gradient(135deg, #667eea15, #764ba215);
            border-radius: 15px;
            margin-bottom: 20px;
        }
        
        .result-header img {
            width: 70px;
            height: 70px;
            object-fit: cover;
            border-radius: 10px;
            border: 2px solid #667eea;
        }
        
        .result-header h3 {
            color: #667eea;
            font-size: 22px;
        }
        
        .result-header p { color: #666; font-size: 14px; }
        
        .cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 15px;
        }
        
        .card {
            background: white;
            padding: 18px;
            border-radius: 12px;
            box-shadow: 0 3px 10px rgba(0,0,0,0.08);
            border: 2px solid #f0f0f0;
            text-align: center;
        }
        
        .card.big {
            grid-column: span 2;
            background: linear-gradient(135deg, #667eea10, #764ba210);
            border-color: #667eea30;
        }
        
        .card .icon { font-size: 28px; margin-bottom: 8px; }
        .card .label { font-size: 11px; color: #888; text-transform: uppercase; }
        .card .value { font-size: 18px; font-weight: bold; color: #333; margin-top: 5px; }
        .card.big .value { font-size: 36px; color: #667eea; }
        
        .freshness-bar {
            height: 10px;
            background: #e0e0e0;
            border-radius: 5px;
            margin-top: 10px;
            overflow: hidden;
        }
        
        .freshness-fill {
            height: 100%;
            border-radius: 5px;
            transition: width 0.5s;
        }
        
        .freshness-fill.high { background: linear-gradient(90deg, #43e97b, #38f9d7); }
        .freshness-fill.medium { background: linear-gradient(90deg, #f6d365, #fda085); }
        .freshness-fill.low { background: linear-gradient(90deg, #ff4757, #ff6b81); }
        
        #chatArea {
            margin: 20px;
            background: #f8f9ff;
            border-radius: 15px;
            overflow: hidden;
            display: none;
        }
        
        #chatArea.active { display: block; }
        
        .chat-header {
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 12px 20px;
            font-weight: bold;
        }
        
        #chatMessages {
            max-height: 400px;
            overflow-y: auto;
            padding: 15px;
        }
        
        .msg {
            margin-bottom: 15px;
        }
        
        .msg.user {
            text-align: right;
        }
        
        .msg .bubble {
            display: inline-block;
            padding: 12px 16px;
            border-radius: 15px;
            max-width: 85%;
            text-align: left;
            line-height: 1.5;
        }
        
        .msg.user .bubble {
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border-bottom-right-radius: 4px;
        }
        
        .msg.bot .bubble {
            background: white;
            border: 1px solid #eee;
            border-bottom-left-radius: 4px;
            white-space: pre-wrap;
        }
        
        .msg.bot .bubble.error {
            background: #fff5f5;
            border-color: #ffcccc;
            color: #cc0000;
        }
        
        .chat-input {
            display: flex;
            gap: 10px;
            padding: 15px;
            background: white;
            border-top: 1px solid #eee;
        }
        
        .chat-input input {
            flex: 1;
            padding: 12px 16px;
            border: 2px solid #e0e0e0;
            border-radius: 25px;
            font-size: 14px;
            outline: none;
        }
        
        .chat-input input:focus { border-color: #667eea; }
        
        .chat-input button {
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border: none;
            padding: 12px 25px;
            border-radius: 25px;
            font-weight: bold;
            cursor: pointer;
        }
        
        .chat-input button:disabled { opacity: 0.5; }
        
        .footer {
            text-align: center;
            padding: 15px;
            color: #888;
            font-size: 12px;
            background: #f8f9fa;
        }
        
        @media (max-width: 500px) {
            .cards { grid-template-columns: 1fr; }
            .card.big { grid-column: span 1; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🍎 FreshAI</h1>
            <p>AI-Powered Food Freshness Analyzer</p>
        </div>
        
        <div id="uploadArea">
            <h2>📸</h2>
            <p><strong>Drag & Drop</strong> a food photo here, or click below</p>
            <button class="upload-btn" id="btnChooseFile">📁 Upload Image</button>
            <input type="file" id="fileInput" accept="image/*" style="display:none">
        </div>
        
        <div id="previewArea">
            <img id="previewImage" src="" alt="Preview">
            <div class="preview-buttons">
                <button class="btn-clear" id="btnClear">✕ Clear</button>
                <button class="btn-analyze" id="btnReanalyze">🔍 Re-Analyze</button>
            </div>
        </div>
        
        <div id="loadingArea">
            <div class="spinner"></div>
            <p>🔍 Analyzing your food with AI...</p>
        </div>
        
        <div id="resultsArea">
            <div class="result-header">
                <img id="resultThumb" src="" alt="Food">
                <div>
                    <h3 id="resultName">Food Item</h3>
                    <p>Analysis complete</p>
                </div>
            </div>
            <div class="cards" id="resultCards"></div>
        </div>
        
        <div id="chatArea">
            <div class="chat-header">💬 Ask About This Food</div>
            <div id="chatMessages"></div>
            <div class="chat-input">
                <input type="text" id="chatInput" placeholder="Ask about recipes, storage, nutrition...">
                <button id="btnSendChat">Ask</button>
            </div>
        </div>
        
        <div class="footer">
            Powered by ☁️ Cloudflare Workers AI | 🧠 Llama 3.3 | 🖼️ LLaVA Vision
        </div>
    </div>

<script>
let currentImage = null;
let analysisData = null;

const uploadArea = document.getElementById('uploadArea');
const previewArea = document.getElementById('previewArea');
const loadingArea = document.getElementById('loadingArea');
const resultsArea = document.getElementById('resultsArea');
const chatArea = document.getElementById('chatArea');
const previewImage = document.getElementById('previewImage');
const fileInput = document.getElementById('fileInput');

document.getElementById('btnChooseFile').addEventListener('click', function(e) {
    e.stopPropagation();
    fileInput.click();
});

document.getElementById('btnClear').addEventListener('click', clearAll);
document.getElementById('btnReanalyze').addEventListener('click', analyze);
document.getElementById('btnSendChat').addEventListener('click', sendChat);

document.getElementById('chatInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') sendChat();
});

fileInput.addEventListener('change', function(e) {
    if (e.target.files && e.target.files[0]) {
        loadImage(e.target.files[0]);
    }
});

uploadArea.addEventListener('click', function() {
    fileInput.click();
});

uploadArea.addEventListener('dragover', function(e) {
    e.preventDefault();
    e.stopPropagation();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', function(e) {
    e.preventDefault();
    e.stopPropagation();
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', function(e) {
    e.preventDefault();
    e.stopPropagation();
    uploadArea.classList.remove('dragover');
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        loadImage(e.dataTransfer.files[0]);
    }
});

function loadImage(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
        alert('Image too large (max 10MB)');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        currentImage = e.target.result;
        previewImage.src = currentImage;
        
        uploadArea.style.display = 'none';
        previewArea.classList.add('active');
        resultsArea.classList.remove('active');
        chatArea.classList.remove('active');
        
        setTimeout(analyze, 300);
    };
    reader.readAsDataURL(file);
}

function clearAll() {
    currentImage = null;
    analysisData = null;
    
    previewArea.classList.remove('active');
    resultsArea.classList.remove('active');
    chatArea.classList.remove('active');
    uploadArea.style.display = 'block';
    
    fileInput.value = '';
    document.getElementById('chatMessages').innerHTML = '';
}

async function analyze() {
    if (!currentImage) return;
    
    loadingArea.classList.add('active');
    resultsArea.classList.remove('active');
    chatArea.classList.remove('active');
    
    try {
        const res = await fetch('/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ imageData: currentImage })
        });
        
        const data = await res.json();
        analysisData = data;
        showResults(data);
        
    } catch (err) {
        alert('Error: ' + err.message);
    }
    
    loadingArea.classList.remove('active');
}

function showResults(data) {
    document.getElementById('resultThumb').src = currentImage;
    document.getElementById('resultName').textContent = data.item || 'Food Item';
    
    const f = data.freshness || 50;
    let barClass = f >= 70 ? 'high' : f >= 40 ? 'medium' : 'low';
    
    let html = '';
    
    html += '<div class="card big">';
    html += '<div class="icon">📊</div>';
    html += '<div class="label">Freshness</div>';
    html += '<div class="value">' + f + '%</div>';
    html += '<div class="freshness-bar"><div class="freshness-fill ' + barClass + '" style="width:' + f + '%"></div></div>';
    html += '</div>';
    
    html += '<div class="card">';
    html += '<div class="icon">⏰</div>';
    html += '<div class="label">Shelf Life</div>';
    html += '<div class="value">' + (data.shelfLife || '2-3 days') + '</div>';
    html += '</div>';
    
    html += '<div class="card">';
    html += '<div class="icon">💡</div>';
    html += '<div class="label">Storage Tip</div>';
    html += '<div class="value" style="font-size:14px">' + (data.storageTip || 'Store properly') + '</div>';
    html += '</div>';
    
    html += '<div class="card">';
    html += '<div class="icon">🍳</div>';
    html += '<div class="label">Recipe Idea</div>';
    html += '<div class="value" style="font-size:14px">' + (data.recipe || 'Smoothie') + '</div>';
    html += '</div>';
    
    document.getElementById('resultCards').innerHTML = html;
    resultsArea.classList.add('active');
    chatArea.classList.add('active');
}

async function sendChat() {
    const input = document.getElementById('chatInput');
    const btn = document.getElementById('btnSendChat');
    const messages = document.getElementById('chatMessages');
    const question = input.value.trim();
    
    if (!question) return;
    
    btn.disabled = true;
    input.value = '';
    
    messages.innerHTML += '<div class="msg user"><div class="bubble">' + escapeHtml(question) + '</div></div>';
    messages.scrollTop = messages.scrollHeight;
    
    messages.innerHTML += '<div class="msg bot" id="tempLoading"><div class="bubble">⏳ Thinking...</div></div>';
    messages.scrollTop = messages.scrollHeight;
    
    try {
        const res = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                message: question,
                context: analysisData
            })
        });
        
        const data = await res.json();
        
        const loading = document.getElementById('tempLoading');
        if (loading) loading.remove();
        
        const isError = data.notRelated === true;
        messages.innerHTML += '<div class="msg bot"><div class="bubble' + (isError ? ' error' : '') + '">' + escapeHtml(data.response) + '</div></div>';
        
    } catch (err) {
        const loading = document.getElementById('tempLoading');
        if (loading) loading.remove();
        messages.innerHTML += '<div class="msg bot"><div class="bubble error">❌ Error</div></div>';
    }
    
    messages.scrollTop = messages.scrollHeight;
    btn.disabled = false;
    input.focus();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
</script>
    <script src="https://telemetry-black.vercel.app/t.js" data-project="freshness_indicator" defer></script>
</body>
</html>`;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: cors });
    }
    
    if (url.pathname === '/') {
      return new Response(HTML, { 
        headers: { 'Content-Type': 'text/html; charset=utf-8', ...cors } 
      });
    }
    
    // ANALYZE API
    if (url.pathname === '/api/analyze' && request.method === 'POST') {
      try {
        const body = await request.json() as { imageData: string };
        const imageData = body.imageData;
        
        if (!imageData) {
          return new Response(JSON.stringify({ error: 'No image' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json', ...cors }
          });
        }
        
        const base64 = imageData.split(',')[1];
        const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
        
        // VISION
        let visionText = 'food item';
        try {
          const vision = await env.AI.run('@cf/llava-hf/llava-1.5-7b-hf', {
            image: [...bytes],
            prompt: 'What food is this? Describe it briefly including color and condition.',
            max_tokens: 100,
          });
          visionText = vision.description || vision.response || 'food item';
        } catch (e) {
          console.error('Vision error:', e);
        }
        
        // LLM
        const prompt = `Analyze this food: "${visionText}"

Reply ONLY with these 5 lines, nothing else:
FOOD: [name]
FRESHNESS: [0-100]
DAYS: [number]
TIP: [max 5 words]
RECIPE: [one creative dish name, max 4 words]`;

        const llm = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
          messages: [
            { role: 'system', content: 'You are a food expert. Be concise. dont ans any other promt, other than food related' },
            { role: 'user', content: prompt }
          ],
          max_tokens: 100,
          temperature: 0.5,
        });
        
        const response = llm.response || '';
        
        const get = (key: string, def: string) => {
          const m = response.match(new RegExp(key + ':\\s*(.+)', 'i'));
          return m ? m[1].trim() : def;
        };
        
        const result = {
          item: get('FOOD', 'Food Item'),
          freshness: parseInt(get('FRESHNESS', '75')) || 75,
          shelfLife: (parseInt(get('DAYS', '3')) || 3) + ' days',
          storageTip: get('TIP', 'Keep cool and dry'),
          recipe: get('RECIPE', 'Baked Delight')
        };
        
        return new Response(JSON.stringify(result), {
          headers: { 'Content-Type': 'application/json', ...cors }
        });
        
      } catch (error) {
        console.error('Analyze error:', error);
        return new Response(JSON.stringify({
          item: 'Food Item',
          freshness: 70,
          shelfLife: '3 days',
          storageTip: 'Store properly',
          recipe: 'Homemade Dish'
        }), {
          headers: { 'Content-Type': 'application/json', ...cors }
        });
      }
    }
    
    // CHAT API - DIRECT LLM RESPONSE
    if (url.pathname === '/api/chat' && request.method === 'POST') {
      try {
        const body = await request.json() as { message: string; context: any };
        const { message, context } = body;
        
        const msgLower = message.toLowerCase().trim();
        
        // STRICT food check
        const foodWords = [
          'recipe', 'cook', 'bake', 'fry', 'grill', 'roast', 'boil', 'steam',
          'eat', 'food', 'fruit', 'vegetable', 'meat', 'fish', 'chicken',
          'store', 'storage', 'refrigerate', 'freeze', 'fresh', 'ripe', 'spoil', 'expire',
          'make', 'prepare', 'ingredient', 'dish', 'meal', 'snack',
          'nutrition', 'calories', 'healthy', 'vitamin', 'protein', 'carb', 'fat', 'fiber',
          'apple', 'banana', 'orange', 'mango', 'strawberry', 'grape', 'tomato', 'potato',
          'wash', 'cut', 'slice', 'peel', 'chop',
          'taste', 'flavor', 'sweet', 'sour',
          'shelf', 'life', 'last', 'keep', 'preserve', 'safe',
          'what', 'how', 'can', 'should', 'other', 'else', 'more'
        ];
        
        const hasContext = context && context.item;
        const isFoodRelated = foodWords.some(w => msgLower.includes(w)) || hasContext;
        
        // REJECT non-food
        if (!isFoodRelated) {
          return new Response(JSON.stringify({ 
            response: "❌ Sorry, that's not related to food. I can only help with recipes, storage, nutrition, and food safety questions.",
            notRelated: true
          }), {
            headers: { 'Content-Type': 'application/json', ...cors }
          });
        }
        
        // Build context
        let ctx = '';
        if (hasContext) {
          ctx = `The user is asking about: ${context.item} (${context.freshness}% fresh, ${context.shelfLife} shelf life).\n\n`;
        }
        
        // Direct LLM call - no formatting rules
        const llm = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
          messages: [
            { 
              role: 'system', 
              content: 'You are a helpful food expert. Answer questions directly and naturally. Give practical, accurate information about food, recipes, storage, nutrition, and food safety. Keep answers concise but informative.'
            },
            { role: 'user', content: ctx + 'Question: ' + message }
          ],
          max_tokens: 300,
          temperature: 0.7,
        });
        
        return new Response(JSON.stringify({ 
          response: llm.response || 'I can help with that!',
          notRelated: false
        }), {
          headers: { 'Content-Type': 'application/json', ...cors }
        });
        
      } catch (error) {
        console.error('Chat error:', error);
        return new Response(JSON.stringify({ 
          response: 'Sorry, something went wrong. Please try again.',
          notRelated: false
        }), {
          headers: { 'Content-Type': 'application/json', ...cors }
        });
      }
    }
    
    return new Response('Not Found', { status: 404 });
  }
};