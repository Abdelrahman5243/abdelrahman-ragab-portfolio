import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In dev the Sanity Studio runs on its own server (`npm run admin`, port
// 3333). Redirect /admin (and the old /studio name) there so the same URL
// works locally and in production, where the studio is built into /admin.
const adminDevRedirect = {
  name: "admin-dev-redirect",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (!/^\/(admin|studio)(\/|$)/.test(req.url)) return next();
      const rest = req.url.replace(/^\/(admin|studio)/, "");
      res.statusCode = 302;
      res.setHeader("Location", `http://localhost:3333/admin${rest}`);
      res.end();
    });
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), adminDevRedirect],
  build: {
    // Enable CSS code splitting
    cssCodeSplit: true,
    // Optimize chunk size
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Keep large feature libraries out of the entry route. The JSX
        // runtime is explicitly grouped with React so it cannot pull a
        // markdown or animation chunk into the initial mobile request.
        manualChunks(id) {
          // Rollup's shared CommonJS helper otherwise lands in whichever
          // vendor chunk claims it first (it was form-vendor), forcing that
          // chunk onto the initial request.
          if (id.includes("commonjsHelpers")) return "react-vendor";
          if (!id.includes("node_modules")) return;
          // Must run before the React check: "@formspree/react/" also
          // contains "/react/" and was being bundled into react-vendor.
          if (id.includes("/@formspree/")) return "form-vendor";
          // Rollup can otherwise place React's JSX runtime in the first
          // package chunk it encounters (previously Framer Motion).
          if (
            id.includes("/react/") ||
            id.includes("/react-dom/") ||
            id.includes("/scheduler/") ||
            id.includes("/react-router")
          )
            return "react-vendor";
          // Swiper is only used on the project details page; keep it (and its
          // CSS) out of the entry instead of grouping it with the icons.
          if (id.includes("/swiper/")) return "swiper-vendor";
          // framer-motion is deliberately NOT grouped: the app uses
          // LazyMotion + `m`, so Rollup can keep the small core in a shared
          // chunk and load the animation features asynchronously. A single
          // manual chunk would pull the whole library onto the first request.
          if (id.includes("/i18next") || id.includes("/react-i18next")) return "i18n-vendor";
          if (id.includes("/lucide-react/")) return "ui-vendor";
          if (
            id.includes("/react-markdown/") ||
            id.includes("/remark-gfm/") ||
            id.includes("/rehype-") ||
            id.includes("/highlight.js/")
          )
            return "markdown-vendor";
        },
        // Optimize chunk file names
        chunkFileNames: "assets/js/[name]-[hash].js",
        entryFileNames: "assets/js/[name]-[hash].js",
        assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
      },
    },
    // Minification options
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log in production
        drop_debugger: true,
      },
    },
    // Source maps for production debugging (optional, can be disabled)
    sourcemap: false,
  },
  // Optimize dependencies
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router-dom",
      "framer-motion",
      "i18next",
      "react-i18next",
    ],
  },
});
