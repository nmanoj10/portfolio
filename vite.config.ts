import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  build: {
    // Optimize chunk splitting for better caching and parallel loading
    rollupOptions: {
      output: {
        manualChunks: (id: string) => {
          // Vendor chunks - split heavy libraries
          if (id.includes('node_modules')) {
            if (id.includes('gsap') || id.includes('@gsap/react')) return 'vendor-gsap';
            if (id.includes('three') || id.includes('@types/three')) return 'vendor-three';
            if (id.includes('@splinetool/react-spline') || id.includes('@splinetool/runtime')) return 'vendor-spline';
            if (id.includes('framer-motion') || id.includes('split-type') || id.includes('lenis')) return 'vendor-animation';
            if (id.includes('lucide-react') || id.includes('clsx') || id.includes('tailwind-merge') || id.includes('class-variance-authority')) return 'vendor-ui';
            if (id.includes('react') || id.includes('react-dom')) return 'vendor-react';
            return 'vendor'; // Other node_modules
          }
        },
        // Optimize chunk file names for caching
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
    // Enable CSS code splitting
    cssCodeSplit: true,
    // Reduce bundle size
    minify: 'esbuild',
    // Generate sourcemaps for debugging (disable in production if needed)
    sourcemap: false,
    // Target modern browsers for smaller output
    target: 'es2022',
  },
  // Optimize dependencies
  optimizeDeps: {
    include: ['gsap', '@gsap/react', 'split-type', 'lenis'],
    exclude: ['@splinetool/react-spline', '@splinetool/runtime'],
  },
})
