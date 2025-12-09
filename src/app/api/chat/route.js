
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { messages, systemPrompt } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key is not configured on the server' },
        { status: 500 }
      );
    }

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages are required and must be an array' },
        { status: 400 }
      );
    }

    const formattedMessages = formatMessagesForGemini(messages, systemPrompt);

    const response = await fetch(
     `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: formattedMessages,
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
          safetySettings: [
            {
              category: 'HARM_CATEGORY_HARASSMENT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE',
            },
            {
              category: 'HARM_CATEGORY_HATE_SPEECH',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE',
            },
            {
              category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE',
            },
            {
              category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
              threshold: 'BLOCK_MEDIUM_AND_ABOVE',
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      let errorData = null;
      try {
        errorData = await response.json();
      } catch {
        // ignore if body isn't JSON
      }

      console.error('Gemini API error:', response.status, errorData);

      return NextResponse.json(
        {
          error: 'Gemini API error',
          status: response.status,
          details: errorData,
        },
        { status: 500 }
      );
    }

    const data = await response.json();
    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!responseText) {
      return NextResponse.json(
        { error: 'No response text from Gemini' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      response: responseText,
    });
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return NextResponse.json(
      {
        error: 'Failed to get response from AI',
        details: error.message,
      },
      { status: 500 }
    );
  }
}

// Helper function to format messages for Gemini
function formatMessagesForGemini(messages, systemPrompt) {
  const formatted = [];

  if (systemPrompt) {
    formatted.push({
      role: 'user',
      parts: [{ text: systemPrompt }],
    });
    formatted.push({
      role: 'model',
      parts: [
        {
          text: 'I understand. I will follow these guidelines as CivicAi.',
        },
      ],
    });
  }

  messages.forEach((msg) => {
    if (msg.role === 'assistant') {
      formatted.push({
        role: 'model',
        parts: [{ text: msg.content }],
      });
    } else if (msg.role === 'user') {
      formatted.push({
        role: 'user',
        parts: [{ text: msg.content }],
      });
    }
  });

  return formatted;
}
