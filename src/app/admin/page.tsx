import type { Metadata } from 'next';
import React from 'react';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/supabase/server';
import AdminDashboardClient from '@/components/AdminDashboardClient';

export const metadata: Metadata = {
  title: 'Studio Admin Dashboard',
  description: 'Manage artworks, uploads, orders, inquiries, and email list subscribers.'
};

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const auth = await requireAdmin();
  if (!auth.ok) {
    redirect('/admin/login');
  }

  return <AdminDashboardClient adminEmail={auth.user.email || 'apriltsosie@hotmail.com'} />;
}
