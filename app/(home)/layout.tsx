import React, { ReactNode } from "react";
import PrivateRoute from "@/components/editor/PrivateRoute";
export default function Layout({ children }: { children: ReactNode }) {
	return (
		<>
			<PrivateRoute>
				{children}
			</PrivateRoute>
		</>
	);
}
