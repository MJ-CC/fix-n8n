import { MaintenanceRecord } from '../types';

export const submitToN8n = async (webhookUrl: string, data: MaintenanceRecord): Promise<boolean> => {
  if (!webhookUrl) {
    throw new Error('Webhook URL is missing');
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Server responded with ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error('Failed to submit to n8n:', error);
    throw error;
  }
};