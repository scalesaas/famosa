// app/dashboard/layout.tsx
"use client";
import React from "react";
import PrivateRoute from "@/components/editor/PrivateRoute";
import FamosaFooter from "@/components/Footer";

export default function DashboardLayout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode;
}) {
  return (
    <PrivateRoute>
      <section>
        {children}
      </section>
       <FamosaFooter />
    </PrivateRoute>
   
  );
}