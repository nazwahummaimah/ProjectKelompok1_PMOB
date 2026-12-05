export interface ForecastDay {
  date: string;
  predicted_revenue: number;
  predicted_transactions: number;
}

export interface AdminForecastResponse {
  success: boolean;
  forecast_horizon_days: number;
  model: string;
  history_last_date: string;
  forecast: ForecastDay[];
  notes?: string[];
}

export async function getAdminForecast(
  accessToken: string,
): Promise<AdminForecastResponse> {
  const baseUrl = process.env.EXPO_PUBLIC_FORECAST_API_URL;

  if (!baseUrl) {
    throw new Error(
      'EXPO_PUBLIC_FORECAST_API_URL belum dikonfigurasi pada environment aplikasi.',
    );
  }

  const response = await fetch(
    `${baseUrl.replace(/\/$/, '')}/api/v1/admin/forecast`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: 'application/json',
      },
    },
  );

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      payload?.detail ??
        `Gagal mengambil forecasting (HTTP ${response.status}).`,
    );
  }

  return payload as AdminForecastResponse;
}
