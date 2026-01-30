import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  benefits: string[];
}

export interface Partner {
  name: string;
  logo: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}