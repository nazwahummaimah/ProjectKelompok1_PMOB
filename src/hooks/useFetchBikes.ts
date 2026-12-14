
import { useCallback, useEffect, useState } from 'react';

import type { BikeData } from '../constants/bikes';
import {
  getBikes,
  type Bike,
} from '../services/bikeService';

export const useFetchBikes = () => {
  const [bikes, setBikes] = useState<BikeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBikes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const rows: Bike[] = await getBikes();

      const mappedBikes: BikeData[] = rows.map((bike: Bike) => ({
        id: bike.id,
        category: bike.category,
        name: bike.name,

        price: Number(bike.price_per_hour).toLocaleString('id-ID'),

        status: bike.status,

        location: bike.location || 'Outlet Jamal Jepret',

        address: bike.address || undefined,

        hours: bike.opening_hours || undefined,

        features: bike.features ?? [],

        image:
          bike.image_url ||
          'https://placehold.co/400x200/png',

        techCondition: bike.technical_condition || undefined,

        tireSize: bike.tire_size || undefined,

        brakes: bike.brakes || undefined,

        transmission: bike.transmission || undefined,

        facilities: bike.facilities || undefined,

        extraTags: bike.extra_tags ?? [],
      }));

      setBikes(mappedBikes);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal mengambil data sepeda.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchBikes();
  }, [fetchBikes]);

  return {
    bikes,
    loading,
    error,
    refetch: fetchBikes,
  };
};
