import {apiRequest} from '#transport.ts';

export async function submitForm(action: string, body: FormData | URLSearchParams): Promise<Response> {
  return await apiRequest(action, {method: 'POST', body});
}
