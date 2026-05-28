require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
  console.warn('تحذير: الرجاء تعيين OPENAI_API_KEY قبل التشغيل. راجع README.md');
}

app.use(express.static(__dirname));
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  if (!OPENAI_API_KEY) {
    return res.status(500).json({ error: 'OPENAI_API_KEY غير مضبوط' });
  }

  const { question } = req.body;
  if (!question) {
    return res.status(400).json({ error: 'السؤال مفقود' });
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'أنت مساعد برمجي ذكي يساعد المستخدم في كتابة وشرح وتصحيح الأكواد.' },
          { role: 'user', content: question },
        ],
        max_tokens: 800,
        temperature: 0.2,
      }),
    });

    const result = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: result.error?.message || 'خطأ من OpenAI' });
    }

    const answer = result.choices?.[0]?.message?.content || 'لم يتم الحصول على رد.';
    res.json({ answer });
  } catch (error) {
    console.error('API error:', error);
    res.status(500).json({ error: 'حدث خطأ أثناء الاتصال بـ OpenAI' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
