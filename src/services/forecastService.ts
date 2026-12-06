export interface ForecastDayV3 {
  date: string;
  predicted_revenue: number;
  predicted_transactions: number;
}

export interface PeakHourForecast {
  date: string;
  predicted_peak_hour: number;
  predicted_transactions_at_peak: number;
}

export interface HourlyForecast {
  date: string;
  hour: number;
  predicted_transactions: number;
}

export interface BikeCategoryForecast {
  date: string;
  category: string;
  predicted_bike_demand: number;
}

export interface AdminForecastResponse {
  success: boolean;
  forecast_horizon_days: number;
  timezone: string;
  v3: {
    model: string;
    targets: string[];
    history_last_date: string;
    forecast: ForecastDayV3[];
    notes?: string[];
  };
  v4: {
    model: string;
    targets: string[];
    history_last_date: string;
    forecast: {
      busiest_hours_by_date: PeakHourForecast[];
      hourly_detail: HourlyForecast[];
      bike_category_demand: BikeCategoryForecast[];
    };
    notes?: string[];
  };
}

export async function getAdminForecast(
  accessToken: string,
): Promise<AdminForecastResponse> {
  const baseUrl = process.env.EXPO_PUBLIC_FORECAST_API_URL?.trim();

  if (!baseUrl) {
    throw new Error(
      'EXPO_PUBLIC_FORECAST_API_URL belum dikonfigurasi. Periksa file .env.',
    );
  }

  const normalizedBaseUrl = baseUrl.replace(/\/+$/, '');

  let response: Response;

  try {
    response = await fetch(
      `${normalizedBaseUrl}/api/v1/admin/forecast`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: 'application/json',
        },
      },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Kesalahan jaringan tidak diketahui.';

    throw new Error(
      `Tidak dapat terhubung ke server forecasting (${normalizedBaseUrl}). ` +
      `Pastikan FastAPI aktif, alamat IP benar, dan HP/laptop berada pada jaringan yang sama. Detail: ${message}`,
    );
  }

  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const detail =
      payload &&
      typeof payload === 'object' &&
      'detail' in payload &&
      typeof (payload as { detail?: unknown }).detail === 'string'
        ? (payload as { detail: string }).detail
        : `Gagal mengambil forecasting (HTTP ${response.status}).`;

    throw new Error(detail);
  }

  if (
    !payload ||
    typeof payload !== 'object' ||
    !('v3' in payload) ||
    !('v4' in payload)
  ) {
    throw new Error(
      'Format respons API tidak sesuai. Backend harus mengirim properti v3 dan v4.',
    );
  }

  return payload as AdminForecastResponse;
}
