import { createApp } from '@appdeploy/sdk';

const app = createApp();

app.post('/api/ai/product', async (req, res) => {
  try {
    const { idea, audience, format, tone } = req.body ?? {};

    if (!idea || typeof idea !== 'string' || !idea.trim()) {
      return res.status(400).json({ error: 'A product idea is required.' });
    }

    const safeAudience = typeof audience === 'string' && audience.trim() ? audience.trim() : 'Creators';
    const safeFormat = typeof format === 'string' && format.trim() ? format.trim() : 'Digital workbook';
    const safeTone = typeof tone === 'string' && tone.trim() ? tone.trim() : 'Clear and encouraging';

    const prompt = [
      `Create a structured digital product draft in a ${safeTone} tone.`,
      `Format: ${safeFormat}`,
      `Target audience: ${safeAudience}`,
      `Idea: ${idea.trim()}`,
      '',
      'Include:',
      '1. Working title & subtitle',
      '2. Core promise / outcome',
      '3. Module or section outline (5-7 sections)',
      '4. Key deliverables & checklist',
      '5. Suggested next step before publishing',
    ].join('\n');

    const aiResponse = await app.ai.generate({
      prompt,
    });

    const text =
      typeof aiResponse?.text === 'string'
        ? aiResponse.text
        : typeof aiResponse === 'string'
          ? aiResponse
          : '';

    if (!text.trim()) {
      return res.status(502).json({ error: 'The AI service returned an empty draft.' });
    }

    return res.json({ text });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate product draft.';
    return res.status(500).json({ error: message });
  }
});

export default app;
