import type { Metadata } from 'next';
import React from 'react';
import AdminLoginClient from '@/components/AdminLoginClient';

export const metadata: Metadata = {
  title: 'Studio Admin Login',
  description: 'Sign in to manage April Kristine Nona Tsosie artworks, orders, inquiries, and email subscribers.'
};

export default function AdminLoginPage() {
  return <AdminLoginClient />;
}
