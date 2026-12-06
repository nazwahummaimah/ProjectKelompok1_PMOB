
import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';

import { supabase } from '../../lib/supabase';
import {
  getAdminForecast,
  AdminForecastResponse,
  BikeCategoryForecast,
} from '../../services/forecastService';
import { COLORS, FONTS, SIZES } from '../../constants/theme';

// =============================================
// FORMAT HELPERS
// =============================================

function formatRupiah(value: number): string {
  return `Rp${Math.round(value).toLocaleString('id-ID')}`;
}

function formatNumber(value: number): string {
  return Math.round(value).toLocaleString('id-ID');
}

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

function formatHour(hour: number, transactions: number): string {
  if (transactions <= 0) {
    return 'Belum teridentifikasi';
  }

  return `${String(hour).padStart(2, '0')}.00 WIB`;
}

function categoryLabel(category: string): string {
  if (category === 'mountain_bike') return 'Mountain Bike';
  if (category === 'folding_bike') return 'Folding Bike';

  return category
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function safeNumber(value: number): number {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

// =============================================
// CATEGORY GROUPING
// =============================================

function groupCategoryForecast(
  items: BikeCategoryForecast[],
  dates: string[],
): Record<string, BikeCategoryForecast[]> {
  const grouped: Record<string, BikeCategoryForecast[]> = {};

  dates.forEach((date) => {
    grouped[date] = [];
  });

  items.forEach((item) => {
    if (!grouped[item.date]) {
      return;
    }

    grouped[item.date].push(item);
  });

  return grouped;
}

// =============================================
// MAIN COMPONENT
// =============================================

export default function AdminForecastCard() {
  const [data, setData] = useState<AdminForecastResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // ===========================================
  // LOAD FORECAST
  // ===========================================

  const loadForecast = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const {
        data: sessionData,
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        throw sessionError;
      }

      const token = sessionData.session?.access_token;

      if (!token) {
        throw new Error(
          'Sesi Admin tidak ditemukan. Silakan login kembali.',
        );
      }

      const result = await getAdminForecast(token);

      setData(result);
    } catch (err) {
      setData(null);

      setError(
        err instanceof Error
          ? err.message
          : 'Gagal memuat forecasting.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadForecast();
    }, [loadForecast]),
  );

  // ===========================================
  // PREPARE FORECAST DATA
  // ===========================================

  const horizon = Math.max(
    1,
    data?.forecast_horizon_days || 7,
  );

  const v3Forecast = (data?.v3?.forecast ?? []).slice(0, horizon);

  const peakForecast = (data?.v4?.forecast?.busiest_hours_by_date ?? [])
    .slice(0, horizon);

  const categoryForecast =
    data?.v4?.forecast?.bike_category_demand ?? [];

  const forecastDates = useMemo(() => {
    if (v3Forecast.length > 0) {
      return v3Forecast.map((item) => item.date);
    }

    return [
      ...new Set(categoryForecast.map((item) => item.date)),
    ]
      .sort()
      .slice(0, horizon);
  }, [v3Forecast, categoryForecast, horizon]);

  const categoryByDate = useMemo(
    () => groupCategoryForecast(categoryForecast, forecastDates),
    [categoryForecast, forecastDates],
  );

  const maxRevenue = Math.max(
    1,
    ...v3Forecast.map((item) => safeNumber(item.predicted_revenue)),
  );

  const totalRevenue = v3Forecast.reduce(
    (total, item) => total + safeNumber(item.predicted_revenue),
    0,
  );

  const totalTransactions = v3Forecast.reduce(
    (total, item) =>
      total + safeNumber(item.predicted_transactions),
    0,
  );

  const categoryMax = Math.max(
    1,
    ...categoryForecast
      .filter((item) => forecastDates.includes(item.date))
      .map((item) => safeNumber(item.predicted_bike_demand)),
  );

  // ===========================================
  // RENDER
  // ===========================================

  return (
    <View style={styles.card}>
      {/* HEADER */}

      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <Ionicons
            name="analytics-outline"
            size={23}
            color={COLORS.secondaryDark}
          />
        </View>

        <View style={styles.headerText}>
          <Text style={styles.title}>
            AI Forecasting
          </Text>

          <Text style={styles.subtitle}>
            Prediksi bisnis Jamal Jepret untuk {horizon} hari ke depan
          </Text>
        </View>

        <TouchableOpacity
          onPress={loadForecast}
          disabled={loading}
          accessibilityRole="button"
          accessibilityLabel="Muat ulang forecasting"
          style={styles.refreshButton}
        >
          {loading ? (
            <ActivityIndicator
              size="small"
              color={COLORS.secondaryDark}
            />
          ) : (
            <Ionicons
              name="refresh-outline"
              size={23}
              color={COLORS.secondaryDark}
            />
          )}
        </TouchableOpacity>
      </View>

      {/* LOADING */}

      {loading ? (
        <View style={styles.state}>
          <ActivityIndicator
            color={COLORS.secondaryDark}
            size="large"
          />

          <Text style={styles.muted}>
            Mengambil hasil prediksi AI...
          </Text>
        </View>
      ) : error ? (
        /* ERROR */

        <View style={styles.errorBox}>
          <View style={styles.errorHeading}>
            <Ionicons
              name="alert-circle-outline"
              size={20}
              color="#B91C1C"
            />

            <Text style={styles.errorTitle}>
              Forecasting belum dapat dimuat
            </Text>
          </View>

          <Text style={styles.errorText}>
            {error}
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={loadForecast}
          >
            <Text style={styles.retry}>
              Coba lagi
            </Text>
          </TouchableOpacity>
        </View>
      ) : data ? (
        <>
          {/* =================================
              V3 MODEL
          ================================= */}

          <View style={styles.modelHeader}>
            <View style={styles.modelPill}>
              <Ionicons
                name="sparkles-outline"
                size={15}
                color={COLORS.secondaryDark}
              />

              <Text style={styles.modelText}>
                Model v3 · {data.v3.model}
              </Text>
            </View>

            <Text style={styles.horizonBadge}>
              {horizon} Hari
            </Text>
          </View>

          {/* SUMMARY */}

          <Text style={styles.sectionTitle}>
            Ringkasan Prediksi Bisnis
          </Text>

          <View style={styles.summaryContainer}>
            <View style={styles.summaryBox}>
              <View style={styles.summaryIconRevenue}>
                <Ionicons
                  name="wallet-outline"
                  size={19}
                  color="#0369A1"
                />
              </View>

              <Text style={styles.summaryLabel}>
                Estimasi Pendapatan
              </Text>

              <Text style={styles.summaryValue}>
                {formatRupiah(totalRevenue)}
              </Text>

              <Text style={styles.summaryHint}>
                Total {horizon} hari
              </Text>
            </View>

            <View style={styles.summaryBox}>
              <View style={styles.summaryIconTransaction}>
                <Ionicons
                  name="receipt-outline"
                  size={19}
                  color="#15803D"
                />
              </View>

              <Text style={styles.summaryLabel}>
                Estimasi Transaksi
              </Text>

              <Text style={styles.summaryValue}>
                {formatNumber(totalTransactions)}
              </Text>

              <Text style={styles.summaryHint}>
                Total {horizon} hari
              </Text>
            </View>
          </View>

          {/* DAILY REVENUE */}

          <Text style={styles.sectionTitle}>
            Prediksi Pendapatan Harian
          </Text>

          <Text style={styles.sectionDescription}>
            Perkiraan pendapatan dan jumlah transaksi untuk setiap tanggal.
          </Text>

          {v3Forecast.map((item) => {
            const revenue = safeNumber(item.predicted_revenue);

            const barWidth = Math.max(
              0,
              Math.min(100, (revenue / maxRevenue) * 100),
            );

            return (
              <View
                key={`v3-${item.date}`}
                style={styles.dailyCard}
              >
                <View style={styles.dailyTopRow}>
                  <Text style={styles.dateText}>
                    {formatDate(item.date)}
                  </Text>

                  <Text style={styles.revenue}>
                    {formatRupiah(revenue)}
                  </Text>
                </View>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.revenueProgress,
                      { width: `${barWidth}%` },
                    ]}
                  />
                </View>

                <View style={styles.dailyBottomRow}>
                  <View style={styles.inlineInfo}>
                    <Ionicons
                      name="receipt-outline"
                      size={14}
                      color={COLORS.textSecondary}
                    />

                    <Text style={styles.muted}>
                      {formatNumber(item.predicted_transactions)} transaksi
                    </Text>
                  </View>

                  <Text style={styles.progressHint}>
                    Estimasi harian
                  </Text>
                </View>
              </View>
            );
          })}

          {/* =================================
              V4 MODEL
          ================================= */}

          <View style={styles.v4Header}>
            <View style={styles.v4Pill}>
              <Ionicons
                name="sparkles-outline"
                size={15}
                color="#166534"
              />

              <Text style={styles.v4ModelText}>
                Model v4 · {data.v4.model}
              </Text>
            </View>

            <View style={styles.experimentalTag}>
              <Text style={styles.experimentalText}>
                Eksperimental
              </Text>
            </View>
          </View>

          {/* PEAK HOURS */}

          <Text style={styles.sectionTitle}>
            Prediksi Jam Penyewaan Tersibuk
          </Text>

          <Text style={styles.sectionDescription}>
            Perkiraan waktu dengan aktivitas penyewaan tertinggi setiap hari.
          </Text>

          {peakForecast.map((item) => {
            const transactions = safeNumber(
              item.predicted_transactions_at_peak,
            );

            const identified = transactions > 0;

            return (
              <View
                key={`peak-${item.date}`}
                style={styles.peakCard}
              >
                <View style={styles.peakIcon}>
                  <Ionicons
                    name="time-outline"
                    size={21}
                    color={COLORS.secondaryDark}
                  />
                </View>

                <View style={styles.peakInfo}>
                  <Text style={styles.dateText}>
                    {formatDate(item.date)}
                  </Text>

                  <Text
                    style={[
                      styles.peakValue,
                      !identified && styles.notIdentified,
                    ]}
                  >
                    {formatHour(
                      item.predicted_peak_hour,
                      transactions,
                    )}
                  </Text>

                  <Text style={styles.muted}>
                    {formatNumber(transactions)} transaksi pada jam tersebut
                  </Text>
                </View>
              </View>
            );
          })}

          {/* =================================
              CATEGORY DEMAND
          ================================= */}

          <View style={styles.categoryHeading}>
            <View style={styles.categoryHeadingIcon}>
              <Ionicons
                name="bicycle-outline"
                size={21}
                color={COLORS.secondaryDark}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitleNoMargin}>
                Prediksi Permintaan Kategori Sepeda
              </Text>

              <Text style={styles.sectionDescription}>
                Perbandingan kebutuhan setiap kategori berdasarkan tanggal.
              </Text>
            </View>
          </View>

          {/* LEGEND */}

          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={styles.mountainDot} />
              <Text style={styles.legendText}>
                Mountain Bike
              </Text>
            </View>

            <View style={styles.legendItem}>
              <View style={styles.foldingDot} />
              <Text style={styles.legendText}>
                Folding Bike
              </Text>
            </View>
          </View>

          {/* GROUP BY DATE */}

          {forecastDates.map((date) => {
            const items = categoryByDate[date] ?? [];

            const mountain = items.find(
              (item) => item.category === 'mountain_bike',
            );

            const folding = items.find(
              (item) => item.category === 'folding_bike',
            );

            return (
              <View
                key={`category-date-${date}`}
                style={styles.categoryDateCard}
              >
                <View style={styles.categoryDateHeader}>
                  <Text style={styles.categoryDateTitle}>
                    {formatDate(date)}
                  </Text>

                  <Text style={styles.categoryDateCaption}>
                    Estimasi kebutuhan
                  </Text>
                </View>

                {items.length === 0 ? (
                  <Text style={styles.muted}>
                    Belum ada hasil prediksi kategori untuk tanggal ini.
                  </Text>
                ) : (
                  <>
                    {mountain ? (
                      <CategoryDemandRow
                        label="Mountain Bike"
                        value={mountain.predicted_bike_demand}
                        maxValue={categoryMax}
                        color="#0284C7"
                      />
                    ) : null}

                    {folding ? (
                      <CategoryDemandRow
                        label="Folding Bike"
                        value={folding.predicted_bike_demand}
                        maxValue={categoryMax}
                        color="#16A34A"
                      />
                    ) : null}

                    {items
                      .filter(
                        (item) =>
                          item.category !== 'mountain_bike' &&
                          item.category !== 'folding_bike',
                      )
                      .map((item) => (
                        <CategoryDemandRow
                          key={`${date}-${item.category}`}
                          label={categoryLabel(item.category)}
                          value={item.predicted_bike_demand}
                          maxValue={categoryMax}
                          color="#64748B"
                        />
                      ))}
                  </>
                )}
              </View>
            );
          })}

          {/* =================================
              NOTES
          ================================= */}

          <View style={styles.noteBox}>
            <Ionicons
              name="information-circle-outline"
              size={20}
              color={COLORS.secondaryDark}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.noteTitle}>
                Tentang hasil prediksi
              </Text>

              <Text style={styles.noteText}>
                Model v3 memperkirakan pendapatan dan jumlah transaksi.
                Model v4 memperkirakan jam penyewaan tersibuk serta
                permintaan kategori sepeda.
              </Text>

              <Text style={styles.noteText}>
                Hasil v4 masih eksperimental karena jumlah data historis
                yang tersedia terbatas. Gunakan hasil ini sebagai
                referensi perencanaan saja, bukan sebagai keputusan bisnis utama.
              </Text>
            </View>
          </View>

          {/* FOOTNOTE */}

          <View style={styles.footnoteContainer}>
            <Ionicons
              name="calendar-outline"
              size={14}
              color={COLORS.textSecondary}
            />

            <Text style={styles.footnote}>
              Data historis terakhir: {formatDate(data.v3.history_last_date)}
            </Text>
          </View>

          <Text style={styles.footnote}>
            Horizon prediksi: {horizon} hari · Zona waktu: {data.timezone}
          </Text>
        </>
      ) : (
        <Text style={styles.muted}>
          Belum ada hasil forecasting.
        </Text>
      )}
    </View>
  );
}

// =============================================
// CATEGORY DEMAND ROW
// =============================================

function CategoryDemandRow({
  label,
  value,
  maxValue,
  color,
}: {
  label: string;
  value: number;
  maxValue: number;
  color: string;
}) {
  const safeValue = safeNumber(value);

  const barWidth = Math.max(
    0,
    Math.min(100, (safeValue / Math.max(1, maxValue)) * 100),
  );

  return (
    <View style={styles.categoryItem}>
      <View style={styles.categoryItemTop}>
        <View style={styles.categoryItemLabel}>
          <View
            style={[
              styles.categoryDot,
              { backgroundColor: color },
            ]}
          />

          <Text style={styles.categoryName}>
            {label}
          </Text>
        </View>

        <View style={styles.categoryValue}>
          <Text style={styles.categoryNumber}>
            {formatNumber(safeValue)}
          </Text>

          <Text style={styles.categoryUnit}>
            unit
          </Text>
        </View>
      </View>

      <View style={styles.categoryProgressTrack}>
        <View
          style={[
            styles.categoryProgress,
            {
              width: `${barWidth}%`,
              backgroundColor: color,
            },
          ]}
        />
      </View>
    </View>
  );
}

// =============================================
// STYLES
// =============================================

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLarge,
    padding: SIZES.large,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
  },

  // HEADER

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },

  headerText: {
    flex: 1,
  },

  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  refreshButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    ...FONTS.labelLarge,
    color: COLORS.textPrimary,
  },

  subtitle: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
    marginTop: 3,
    lineHeight: 17,
  },

  state: {
    alignItems: 'center',
    paddingVertical: 25,
    gap: 9,
  },

  muted: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },

  // MODEL HEADER

  modelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },

  modelPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },

  modelText: {
    ...FONTS.caption,
    color: COLORS.secondaryDark,
    fontWeight: '700',
  },

  horizonBadge: {
    ...FONTS.caption,
    color: COLORS.secondaryDark,
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    fontWeight: '700',
  },

  // SECTION

  sectionTitle: {
    ...FONTS.labelLarge,
    color: COLORS.textPrimary,
    marginTop: 15,
    marginBottom: 4,
  },

  sectionTitleNoMargin: {
    ...FONTS.labelLarge,
    color: COLORS.textPrimary,
  },

  sectionDescription: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 10,
  },

  // SUMMARY

  summaryContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },

  summaryBox: {
    flex: 1,
    minWidth: 0,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    backgroundColor: '#FAFCFE',
  },

  summaryIconRevenue: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  summaryIconTransaction: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  summaryLabel: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },

  summaryValue: {
    ...FONTS.labelLarge,
    color: COLORS.secondaryDark,
    marginTop: 5,
  },

  summaryHint: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
    marginTop: 3,
  },

  // DAILY REVENUE

  dailyCard: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  dailyTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },

  dateText: {
    ...FONTS.labelMedium,
    color: COLORS.textPrimary,
  },

  revenue: {
    ...FONTS.labelMedium,
    color: COLORS.secondaryDark,
    fontWeight: '700',
  },

  progressTrack: {
    height: 7,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
    marginTop: 9,
  },

  revenueProgress: {
    height: '100%',
    borderRadius: 10,
    backgroundColor: '#0EA5E9',
  },

  dailyBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 7,
  },

  inlineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  progressHint: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
  },

  // V4

  v4Header: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 22,
    marginBottom: 4,
  },

  v4Pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },

  v4ModelText: {
    ...FONTS.caption,
    color: '#166534',
    fontWeight: '700',
  },

  experimentalTag: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 12,
  },

  experimentalText: {
    ...FONTS.caption,
    color: '#92400E',
    fontWeight: '700',
  },

  // PEAK HOURS

  peakCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  peakIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  peakInfo: {
    flex: 1,
  },

  peakValue: {
    ...FONTS.labelMedium,
    color: COLORS.secondaryDark,
    fontWeight: '700',
    marginTop: 3,
  },

  notIdentified: {
    color: COLORS.textSecondary,
  },

  // CATEGORY

  categoryHeading: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 22,
    marginBottom: 5,
  },

  categoryHeadingIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginTop: 4,
    marginBottom: 11,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  legendText: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
  },

  mountainDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#0284C7',
  },

  foldingDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#16A34A',
  },

  categoryDateCard: {
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },

  categoryDateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    paddingBottom: 10,
    marginBottom: 9,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  categoryDateTitle: {
    ...FONTS.labelMedium,
    color: COLORS.textPrimary,
  },

  categoryDateCaption: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
  },

  categoryItem: {
    marginBottom: 12,
  },

  categoryItemTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },

  categoryItemLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    flex: 1,
  },

  categoryDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },

  categoryName: {
    ...FONTS.caption,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },

  categoryValue: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },

  categoryNumber: {
    ...FONTS.labelLarge,
    color: COLORS.secondaryDark,
  },

  categoryUnit: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
  },

  categoryProgressTrack: {
    height: 7,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
  },

  categoryProgress: {
    height: '100%',
    borderRadius: 10,
  },

  // NOTES

  noteBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    backgroundColor: '#F0F9FF',
    borderRadius: 12,
    padding: 12,
    marginTop: 15,
  },

  noteTitle: {
    ...FONTS.labelMedium,
    color: COLORS.secondaryDark,
    marginBottom: 5,
  },

  noteText: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
    lineHeight: 19,
    marginBottom: 5,
  },

  footnoteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 13,
  },

  footnote: {
    ...FONTS.caption,
    color: COLORS.textSecondary,
    marginTop: 5,
    lineHeight: 18,
  },

  // ERROR

  errorBox: {
    backgroundColor: '#FEF2F2',
    borderRadius: 10,
    padding: 12,
    gap: 9,
  },

  errorHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  errorTitle: {
    ...FONTS.labelMedium,
    color: '#991B1B',
    flex: 1,
  },

  errorText: {
    ...FONTS.caption,
    color: '#B91C1C',
    lineHeight: 18,
  },

  retryButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 8,
  },

  retry: {
    ...FONTS.labelMedium,
    color: '#991B1B',
  },
});
