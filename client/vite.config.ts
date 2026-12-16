import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from "node:path";

// In development the app talks to the server through this proxy, so there is nothing to configure.
const server = process.env.VITE_PROXY_TARGET || 'http://localhost:5050';

// Production: `vite preview` serves the built dist/ on Railway's $PORT.
const preview = {
	host: '0.0.0.0',
	port: Number(process.env.PORT) || 4173,
	allowedHosts: [process.env.RAILWAY_PUBLIC_DOMAIN, '.up.railway.app'].filter(Boolean) as string[],
};

export default defineConfig({
	plugins: [react()],
	resolve: { alias: { "~": path.resolve(__dirname, "src") } },
	preview,
	server: {
		port: 5173,
		proxy: {
			'/api': server,
			'/uploads': server,
			'/socket.io': { target: server, ws: true },
		},
	},
});
