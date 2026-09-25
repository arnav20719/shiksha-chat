export interface Source {
  college: string;
  url: string;
}

export interface AskResponse {
  answer: string;
  sources: Source[];
}

export async function askQuestion(question: string): Promise<AskResponse> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

  const response = await fetch(`${apiUrl}/ask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}