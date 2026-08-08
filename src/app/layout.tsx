'use client'
//import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
//import Menu from "./components/Menu";
import ResponsiveMenu from "./components/ResponsiveMenu/ResponsiveMenu";
import { Provider } from 'react-redux';
import { store } from './redux/store'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/*
export const metadata: Metadata = {
  title: "Restaurant",
  description: "By Gajen Dissanayake",
};
*/

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Provider store={store}><html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      ><ResponsiveMenu/>
        {children}
      </body>
    </html></Provider>
  );
}
