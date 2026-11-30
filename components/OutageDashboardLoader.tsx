'use client';

import dynamic from 'next/dynamic';
import { OutageLoadingSkeleton } from '@/components/ui/skeleton';
import type { DHBVNData } from '@/lib/dhbvn-api';

const OutageDashboard = dynamic(
  () => import('@/components/OutageDashboard'),
  { loading: () => <OutageLoadingSkeleton /> }
);

interface OutageDashboardLoaderProps {
  initialDistrictId?: string;
  initialData?: DHBVNData[];
}

export default function OutageDashboardLoader({ initialDistrictId, initialData }: OutageDashboardLoaderProps = {}) {
  return <OutageDashboard initialDistrictId={initialDistrictId} initialData={initialData} />;
}
