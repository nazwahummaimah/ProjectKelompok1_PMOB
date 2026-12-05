import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';

import { supabase } from '../../lib/supabase';
import { getAdminForecast, AdminForecastResponse } from '../../services/forecastService';
import { COLORS, FONTS, SIZES } from '../../constants/theme';

function formatRupiah(value: number): string {
  return `Rp${Math.round(value).toLocaleString('id-ID')}`;
}

function formatDate(value: string): string {
  return new Date(`${value}T00:00:00`).toLocaleDateString('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export default function AdminForecastCard() {
  const [data, setData] = useState<AdminForecastResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadForecast = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      if (sessionError) throw sessionError;
      const token = sessionData.session?.access_token;
      if (!token) throw new Error('Sesi Admin tidak ditemukan. Silakan login kembali.');

      const result = await getAdminForecast(token);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat forecasting.');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadForecast();
    }, [loadForecast]),
  );

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <Ionicons name="analytics-outline" size={21} color={COLORS.secondaryDark} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Forecasting 7 Hari</Text>
          <Text style={styles.subtitle}>Prediksi pendapatan dan transaksi</Text>
        </View>
        <TouchableOpacity onPress={loadForecast} accessibilityRole="button">
          <Ionicons name="refresh-outline" size={21} color={COLORS.secondaryDark} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.state}>
          <ActivityIndicator color={COLORS.secondaryDark} />
          <Text style={styles.muted}>Menghitung prediksi...</Text>
        </View>
      ) : error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={loadForecast}>
            <Text style={styles.retry}>Coba lagi</Text>
          </TouchableOpacity>
        </View>
      ) : data?.forecast?.length ? (
        <>
          <View style={styles.modelPill}>
            <Ionicons name="sparkles-outline" size={14} color={COLORS.secondaryDark} />
            <Text style={styles.modelText}>{data.model}</Text>
          </View>
          {data.forecast.map((item) => (
            <View key={item.date} style={styles.forecastRow}>
              <View style={styles.dateCol}>
                <Text style={styles.dateText}>{formatDate(item.date)}</Text>
              </View>
              <View style={styles.valueCol}>
                <Text style={styles.revenue}>{formatRupiah(item.predicted_revenue)}</Text>
                <Text style={styles.muted}>{item.predicted_transactions} transaksi</Text>
              </View>
            </View>
          ))}
          <Text style={styles.footnote}>
            Berdasarkan histori hingga {formatDate(data.history_last_date)}. Nilai merupakan estimasi, bukan pendapatan aktual.
          </Text>
        </>
      ) : (
        <Text style={styles.muted}>Belum ada hasil forecasting.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLarge,
    padding: SIZES.large,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  iconWrap: {
    width: 42, height: 42, borderRadius: 13,
    backgroundColor: '#E0F2FE', alignItems: 'center', justifyContent: 'center',
  },
  title: { ...FONTS.labelLarge, color: COLORS.textPrimary },
  subtitle: { ...FONTS.caption, color: COLORS.textSecondary, marginTop: 2 },
  state: { alignItems: 'center', paddingVertical: 22, gap: 8 },
  muted: { ...FONTS.caption, color: COLORS.textSecondary },
  modelPill: {
    alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center',
    gap: 5, backgroundColor: '#E0F2FE', paddingHorizontal: 9,
    paddingVertical: 5, borderRadius: 20, marginBottom: 8,
  },
  modelText: { ...FONTS.caption, color: COLORS.secondaryDark, fontWeight: '700' },
  forecastRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  dateCol: { flex: 1 },
  valueCol: { alignItems: 'flex-end' },
  dateText: { ...FONTS.labelMedium, color: COLORS.textPrimary },
  revenue: { ...FONTS.labelMedium, color: COLORS.secondaryDark, fontWeight: '700' },
  footnote: { ...FONTS.caption, color: COLORS.textSecondary, marginTop: 12, lineHeight: 18 },
  errorBox: { backgroundColor: '#FEF2F2', borderRadius: 10, padding: 12, gap: 8 },
  errorText: { ...FONTS.caption, color: '#B91C1C' },
  retry: { ...FONTS.labelMedium, color: COLORS.secondaryDark },
});
