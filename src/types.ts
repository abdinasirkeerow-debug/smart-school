/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScreenType = 'landing' | 'login' | 'register' | 'reset_password' | 'dashboard';

export interface Student {
  id: string;
  name: string;
  email: string;
  schoolName: string;
  phone: string;
  grade: string;
  status: 'Paid' | 'Partial' | 'Unpaid';
  feeAmount: number;
  paidAmount: number;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  email: string;
  phone: string;
  status: 'Active' | 'On Leave';
  imageUrl?: string;
}

export interface SchoolClass {
  id: string;
  name: string;
  teacherName: string;
  room: string;
  capacity: number;
  studentsCount: number;
}

export interface Activity {
  id: string;
  icon: string;
  iconColor: string;
  bgColor: string;
  title: string;
  time: string;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  type: 'Meeting' | 'Examination' | 'Holiday' | 'Academic';
  color: string;
}

export interface SystemStats {
  serverStatus: 'Optimal' | 'Degraded' | 'Offline';
  databaseConnected: boolean;
  smsGatewayActive: boolean;
  lastBackup: string;
}
