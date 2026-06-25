import { useMemo } from 'react';

interface CalcResults {
  monthlyViews: string;
  conversions: string;
  revenue: string;
}

export function useCalcResults(
  calcFollowers: number,
  calcVideosMonth: number,
  calcConversionRate: number,
  calcAov: number
): CalcResults {
  return useMemo(() => {
    const estViewsPerVideo = Math.floor(calcFollowers * 0.85 + 2500);
    const totalViewsMonth = estViewsPerVideo * calcVideosMonth;
    const totalConversions = Math.floor(totalViewsMonth * (calcConversionRate / 100));
    const monthlyRevenue = totalConversions * calcAov;
    return {
      monthlyViews: totalViewsMonth.toLocaleString(),
      conversions: totalConversions.toLocaleString(),
      revenue: monthlyRevenue.toLocaleString()
    };
  }, [calcFollowers, calcVideosMonth, calcConversionRate, calcAov]);
}
