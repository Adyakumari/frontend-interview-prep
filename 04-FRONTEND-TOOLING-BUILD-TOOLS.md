# Frontend Tooling and Build Tools - Interview Preparation

## Table of Contents
1. [Webpack Core Concepts](#webpack-core-concepts)
2. [Tree Shaking](#tree-shaking)
3. [Code Splitting](#code-splitting)
4. [Webpack vs Vite vs esbuild](#webpack-vs-vite-vs-esbuild)
5. [Environment Variables](#environment-variables)
6. [Module Bundlers](#module-bundlers)
7. [Package Managers](#package-managers)
8. [Build Optimization](#build-optimization)
9. [Development Tools](#development-tools)
10. [Module Systems](#module-systems)

---

## Webpack Core Concepts

### Question: Explain how Webpack works and its core concepts.

**Answer:**

Webpack is a static module bundler that processes application files and dependencies into optimized bundles.

### Core Concepts

#### 1. Entry

Starting point(s) for the dependency graph.

```javascript
// webpack.config.js
module.exports = {
  entry: './src/index.js',
  
  // Multiple entry points
  entry: {
    app: './src/app.js',
    admin: './src/admin.js'
  }
};
```

#### 2. Output

Where to emit bundled files.

```javascript
const path = require('path');

module.exports = {
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js',
    clean: true // Clean dist folder before build
  }
};
```

#### 3. Loaders

Transform files (non-JavaScript) into modules.

```javascript
module.exports = {
  module: {
    rules: [
      // JavaScript/JSX
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react']
          }
        }
      },
      
      // TypeScript
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/
      },
      
      // CSS
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      },
      
      // SCSS
      {
        test: /\.scss$/,
        use: ['style-loader', 'css-loader', 'sass-loader']
      },
      
      // Images
      {
        test: /\.(png|jpg|gif|svg)$/,
        type: 'asset/resource'
      },
      
      // Fonts
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        type: 'asset/resource'
      }
    ]
  }
};
```

#### 4. Plugins

Perform broader tasks (optimization, asset management).

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');

module.exports = {
  plugins: [
    // Generate HTML file
    new HtmlWebpackPlugin({
      template: './src/index.html',
      minify: true
    }),
    
    // Extract CSS to separate file
    new MiniCssExtractPlugin({
      filename: '[name].[contenthash].css'
    }),
    
    // Clean output folder
    new CleanWebpackPlugin()
  ]
};
```

#### 5. Mode

Sets environment (development, production, none).

```javascript
module.exports = {
  mode: 'production', // or 'development'
  
  // Production automatically enables:
  // - Minification
  // - Tree shaking
  // - Scope hoisting
  // - Other optimizations
};
```

### Complete Configuration Example

```javascript
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  // Entry point
  entry: './src/index.js',
  
  // Output configuration
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js',
    clean: true
  },
  
  // Mode
  mode: process.env.NODE_ENV === 'production' ? 'production' : 'development',
  
  // Source maps
  devtool: 'source-map',
  
  // Development server
  devServer: {
    static: './dist',
    port: 3000,
    hot: true,
    open: true
  },
  
  // Module rules
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: 'babel-loader'
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader']
      },
      {
        test: /\.(png|jpg|gif|svg)$/,
        type: 'asset/resource'
      }
    ]
  },
  
  // Plugins
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html'
    }),
    new MiniCssExtractPlugin({
      filename: '[name].[contenthash].css'
    })
  ],
  
  // Resolve extensions
  resolve: {
    extensions: ['.js', '.jsx', '.json'],
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@components': path.resolve(__dirname, 'src/components')
    }
  },
  
  // Optimization
  optimization: {
    splitChunks: {
      chunks: 'all',
      cacheGroups: {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          priority: 10
        }
      }
    },
    runtimeChunk: 'single'
  }
};
```

### How Webpack Works

1. **Parse Entry**: Starts from entry point
2. **Build Dependency Graph**: Follows imports/requires
3. **Apply Loaders**: Transforms files based on rules
4. **Apply Plugins**: Runs plugin logic
5. **Generate Bundles**: Outputs optimized files
6. **Emit Files**: Writes to output directory

### Webpack Dev Server

```javascript
// webpack.config.js
module.exports = {
  devServer: {
    static: {
      directory: path.join(__dirname, 'public')
    },
    port: 3000,
    hot: true, // Hot Module Replacement
    open: true, // Open browser
    historyApiFallback: true, // For SPAs
    compress: true, // Enable gzip
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        pathRewrite: { '^/api': '' }
      }
    }
  }
};
```

### Common Loaders

```bash
# JavaScript/TypeScript
npm install babel-loader @babel/core @babel/preset-env
npm install ts-loader typescript

# CSS
npm install style-loader css-loader
npm install sass-loader sass
npm install postcss-loader postcss autoprefixer

# Assets
# Built-in with Webpack 5 (asset/resource, asset/inline)

# Other
npm install html-loader
npm install file-loader url-loader (legacy, use asset modules)
```

### Common Plugins

```bash
# HTML
npm install html-webpack-plugin

# CSS
npm install mini-css-extract-plugin
npm install css-minimizer-webpack-plugin

# Clean
npm install clean-webpack-plugin

# Copy files
npm install copy-webpack-plugin

# Environment variables
npm install dotenv-webpack

# Bundle analysis
npm install webpack-bundle-analyzer

# Compression
npm install compression-webpack-plugin
```

---

## Tree Shaking

### Question: What is tree shaking and how does it work?

**Answer:**

Tree shaking eliminates dead code (unused exports) from the final bundle, reducing bundle size.

### Requirements

1. **ES6 Module Syntax**: Use `import/export` (not `require`)
2. **Production Mode**: Webpack's production mode enables tree shaking
3. **Side-Effect-Free Code**: Mark modules as side-effect-free

### How It Works

```javascript
// math.js
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export function multiply(a, b) {
  return a * b;
}

// app.js
import { add } from './math'; // Only imports 'add'

console.log(add(1, 2));

// Result: subtract and multiply are NOT included in bundle
```

### Package.json Configuration

```json
{
  "name": "my-app",
  "sideEffects": false,
  
  // Or specify files with side effects
  "sideEffects": [
    "*.css",
    "*.scss",
    "./src/polyfills.js"
  ]
}
```

### Webpack Configuration

```javascript
module.exports = {
  mode: 'production', // Enables tree shaking
  
  optimization: {
    usedExports: true, // Mark used exports
    minimize: true, // Remove dead code
    sideEffects: true // Respect sideEffects flag
  }
};
```

### Side Effects

Code that modifies something outside its scope.

```javascript
// ❌ Has side effects
import './styles.css'; // Modifies DOM
window.myGlobal = 'value'; // Modifies global
console.log('Module loaded'); // I/O operation

// ✅ No side effects
export function pureFunction(x) {
  return x * 2;
}
```

### Examples

#### Unused Export (Removed)

```javascript
// utils.js
export const used = () => 'I am used';
export const unused = () => 'I am not used'; // Removed by tree shaking

// app.js
import { used } from './utils';
console.log(used());
```

#### Dead Code Elimination

```javascript
// Before
if (false) {
  console.log('This will never run');
}

// After tree shaking: removed entirely
```

#### Library Tree Shaking

```javascript
// ❌ Bad - imports entire library
import _ from 'lodash';
_.debounce(fn, 500);

// ✅ Good - imports only what's needed
import debounce from 'lodash/debounce';
debounce(fn, 500);

// ✅ Better - with lodash-es (ES modules)
import { debounce } from 'lodash-es';
debounce(fn, 500);
```

### Verifying Tree Shaking

```bash
# Build for production
npm run build

# Analyze bundle
npm install --save-dev webpack-bundle-analyzer
```

```javascript
// webpack.config.js
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

module.exports = {
  plugins: [
    new BundleAnalyzerPlugin()
  ]
};
```

### Common Issues

```javascript
// ❌ Problem: CommonJS modules don't tree shake
const { add } = require('./math'); // Won't tree shake

// ✅ Solution: Use ES6 imports
import { add } from './math';

// ❌ Problem: Default exports can prevent tree shaking
export default {
  add,
  subtract,
  multiply
};

// ✅ Solution: Named exports
export { add, subtract, multiply };

// ❌ Problem: Babel transforms ES6 to CommonJS
// .babelrc
{
  "presets": [
    ["@babel/preset-env", {
      "modules": "commonjs" // Changes ES6 to CommonJS
    }]
  ]
}

// ✅ Solution: Keep ES6 modules
{
  "presets": [
    ["@babel/preset-env", {
      "modules": false // Preserve ES6 modules
    }]
  ]
}
```

---

## Code Splitting

### Question: Explain code splitting strategies in React.

**Answer:**

Code splitting divides code into smaller chunks that can be loaded on demand, improving initial load time.

### 1. Route-Based Splitting

```javascript
import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Lazy load route components
const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

### 2. Component-Based Splitting

```javascript
import React, { lazy, Suspense } from 'react';

// Lazy load heavy components
const HeavyChart = lazy(() => import('./components/HeavyChart'));
const VideoPlayer = lazy(() => import('./components/VideoPlayer'));

function Dashboard() {
  const [showChart, setShowChart] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowChart(true)}>Show Chart</button>
      
      {showChart && (
        <Suspense fallback={<div>Loading chart...</div>}>
          <HeavyChart />
        </Suspense>
      )}
    </div>
  );
}
```

### 3. Dynamic Imports

```javascript
// Import on user interaction
function handleClick() {
  import('./modules/analytics')
    .then(module => {
      module.trackEvent('button_click');
    })
    .catch(err => {
      console.error('Failed to load module:', err);
    });
}

// With async/await
async function loadModule() {
  try {
    const module = await import('./modules/analytics');
    module.trackEvent('page_view');
  } catch (err) {
    console.error('Failed to load:', err);
  }
}
```

### 4. Vendor Splitting

```javascript
// webpack.config.js
module.exports = {
  optimization: {
    splitChunks: {
      chunks: 'all',
      cacheGroups: {
        // Vendor chunk (node_modules)
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          priority: 10
        },
        
        // React libraries
        react: {
          test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
          name: 'react-vendor',
          priority: 20
        },
        
        // Common code shared across chunks
        common: {
          minChunks: 2,
          name: 'common',
          priority: 5,
          reuseExistingChunk: true
        }
      }
    },
    
    // Runtime chunk
    runtimeChunk: 'single'
  }
};
```

### 5. Named Chunks

```javascript
// Use magic comments to name chunks
const Dashboard = lazy(() => 
  import(/* webpackChunkName: "dashboard" */ './pages/Dashboard')
);

const Profile = lazy(() => 
  import(/* webpackChunkName: "profile" */ './pages/Profile')
);

// Prefetch (load during idle time)
const Analytics = lazy(() => 
  import(/* webpackPrefetch: true */ './pages/Analytics')
);

// Preload (load in parallel with parent)
const Modal = lazy(() => 
  import(/* webpackPreload: true */ './components/Modal')
);
```

### Custom Loading Component

```javascript
function LoadingFallback() {
  return (
    <div className="loading-container">
      <div className="spinner" />
      <p>Loading...</p>
    </div>
  );
}

// Error Boundary
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  render() {
    if (this.state.hasError) {
      return <div>Failed to load. Please refresh.</div>;
    }
    
    return this.props.children;
  }
}

// Usage
function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
```

### Benefits

- ✅ Faster initial page load
- ✅ Reduced bundle size
- ✅ Better caching (unchanged chunks stay cached)
- ✅ Load code only when needed
- ✅ Parallel loading of chunks

### Best Practices

```javascript
// ✅ Split by routes
const Home = lazy(() => import('./pages/Home'));

// ✅ Split heavy components
const Chart = lazy(() => import('react-chartjs-2'));

// ✅ Split by feature
const AdminPanel = lazy(() => import('./features/admin'));

// ❌ Don't over-split (too many small chunks)
const Button = lazy(() => import('./Button')); // Too granular

// ✅ Group related components
const AdminComponents = lazy(() => import('./admin/components'));

// ✅ Use Suspense boundaries appropriately
function Page() {
  return (
    <>
      <Header /> {/* Not lazy */}
      <Suspense fallback={<Loading />}>
        <Content /> {/* Lazy loaded */}
      </Suspense>
      <Footer /> {/* Not lazy */}
    </>
  );
}
```

### Monitoring Bundle Size

```bash
# Install bundle analyzer
npm install --save-dev webpack-bundle-analyzer

# Add to package.json
"scripts": {
  "analyze": "webpack-bundle-analyzer dist/stats.json"
}

# Generate stats file
npm run build -- --profile --json > dist/stats.json

# Analyze
npm run analyze
```

---

## Webpack vs Vite vs esbuild

### Question: What is the difference between Webpack, Vite, and esbuild?

**Answer:**

### Webpack

**Traditional bundler** - Mature, highly configurable, large ecosystem.

**Pros:**
- ✅ Mature and battle-tested
- ✅ Huge ecosystem of loaders/plugins
- ✅ Highly configurable
- ✅ Works with any framework
- ✅ Great for production optimization
- ✅ Extensive documentation

**Cons:**
- ❌ Slow build times (especially large projects)
- ❌ Complex configuration
- ❌ Slow HMR (Hot Module Replacement)
- ❌ Steep learning curve

```javascript
// webpack.config.js
module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js'
  },
  module: {
    rules: [
      { test: /\.jsx?$/, use: 'babel-loader' },
      { test: /\.css$/, use: ['style-loader', 'css-loader'] }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin()
  ]
};
```

**Use When:**
- Need maximum control
- Complex build requirements
- Large, established projects
- Need specific loaders/plugins

### Vite

**Modern build tool** - Fast dev server with ESM, uses Rollup for production.

**Pros:**
- ✅ Extremely fast dev server (native ESM)
- ✅ Instant HMR (<100ms)
- ✅ Minimal configuration
- ✅ Great DX (Developer Experience)
- ✅ Built-in TypeScript support
- ✅ Optimized production builds (Rollup)
- ✅ Framework-agnostic

**Cons:**
- ❌ Newer, smaller ecosystem
- ❌ Different behavior dev vs production
- ❌ Some plugins may not work
- ❌ Browser compatibility (needs ESM)

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
});
```

**How Vite Works:**
- **Dev**: Serves files as native ES modules (no bundling)
- **Production**: Uses Rollup for optimized bundles

**Use When:**
- Starting new projects
- Want fast development
- Framework: React, Vue, Svelte
- Modern browsers only

### esbuild

**Extremely fast bundler** - Written in Go, 10-100x faster than JS bundlers.

**Pros:**
- ✅ Blazingly fast (written in Go)
- ✅ Built-in TypeScript/JSX support
- ✅ Tree shaking
- ✅ Minification
- ✅ Source maps
- ✅ Simple API

**Cons:**
- ❌ Less mature
- ❌ Fewer features than Webpack
- ❌ Limited plugin ecosystem
- ❌ Not suitable for complex builds

```javascript
// esbuild.config.js
const esbuild = require('esbuild');

esbuild.build({
  entryPoints: ['src/index.js'],
  bundle: true,
  outfile: 'dist/bundle.js',
  minify: true,
  sourcemap: true,
  target: ['es2020']
}).catch(() => process.exit(1));
```

**Use When:**
- Need maximum build speed
- Simple build requirements
- As a tool for other bundlers (Vite uses esbuild)

### Comparison Table

| Feature | Webpack | Vite | esbuild |
|---------|---------|------|---------|
| **Speed (dev)** | Slow | Very fast | Extremely fast |
| **Speed (prod)** | Moderate | Fast | Very fast |
| **Configuration** | Complex | Simple | Minimal |
| **Ecosystem** | Huge | Growing | Small |
| **Learning curve** | Steep | Gentle | Gentle |
| **HMR** | Slow | Instant | Fast |
| **Production** | Excellent | Excellent | Good |
| **Flexibility** | Maximum | High | Limited |
| **Maturity** | Very mature | Mature | Less mature |

### Build Time Comparison

```bash
# Approximate build times for medium project

Webpack (dev):   10-30 seconds
Vite (dev):      < 1 second
esbuild:         < 1 second

Webpack (prod):  60-120 seconds
Vite (prod):     20-40 seconds
esbuild:         5-10 seconds
```

### Migration Path

```bash
# From Webpack to Vite

# 1. Install Vite
npm install --save-dev vite @vitejs/plugin-react

# 2. Create vite.config.js
# 3. Update index.html (move to root, add <script type="module">)
# 4. Update imports to use extensions
# 5. Update environment variables (VITE_ prefix)
# 6. Update package.json scripts

{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### Real-World Choice

```
New Project + React/Vue → Vite
Legacy Project → Stick with Webpack
Complex Build Needs → Webpack
Maximum Speed → esbuild (if requirements are simple)
Library Development → Rollup or esbuild
```

---

## Environment Variables

### Question: Explain environment variables and how to use them securely.

**Answer:**

Environment variables store configuration that varies between environments (development, staging, production).

### Creating Environment Files

```bash
# .env (default)
API_URL=http://localhost:3000
DEBUG=true

# .env.development
REACT_APP_API_URL=http://localhost:3000
REACT_APP_DEBUG=true

# .env.production
REACT_APP_API_URL=https://api.example.com
REACT_APP_DEBUG=false

# .env.local (ignored by git, overrides other .env files)
REACT_APP_SECRET_KEY=local-secret-key
```

### Using in Code

#### Create React App

```javascript
// Must prefix with REACT_APP_
console.log(process.env.REACT_APP_API_URL);
console.log(process.env.REACT_APP_DEBUG);

// Not available (no REACT_APP_ prefix)
console.log(process.env.SECRET_KEY); // undefined
```

#### Vite

```javascript
// Must prefix with VITE_
console.log(import.meta.env.VITE_API_URL);
console.log(import.meta.env.VITE_DEBUG);

// Built-in variables
console.log(import.meta.env.MODE); // 'development' or 'production'
console.log(import.meta.env.DEV);  // boolean
console.log(import.meta.env.PROD); // boolean
```

#### Next.js

```javascript
// next.config.js
module.exports = {
  env: {
    API_URL: process.env.API_URL
  },
  
  // Or use public runtime config
  publicRuntimeConfig: {
    apiUrl: process.env.API_URL
  },
  
  // Server-side only
  serverRuntimeConfig: {
    secretKey: process.env.SECRET_KEY
  }
};

// Usage
console.log(process.env.API_URL);

// With runtime config
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();
console.log(publicRuntimeConfig.apiUrl);
```

### Webpack (dotenv-webpack)

```javascript
// webpack.config.js
const Webpack = require('webpack');
const Dotenv = require('dotenv-webpack');

module.exports = {
  plugins: [
    new Dotenv({
      path: './.env',
      safe: true, // Load '.env.example'
      systemvars: true // Load system environment variables
    }),
    
    // Or use DefinePlugin
    new Webpack.DefinePlugin({
      'process.env.API_URL': JSON.stringify(process.env.API_URL),
      'process.env.DEBUG': JSON.stringify(process.env.DEBUG)
    })
  ]
};
```

### TypeScript Support

```typescript
// env.d.ts
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_DEBUG: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Usage (autocomplete and type checking)
const apiUrl: string = import.meta.env.VITE_API_URL;
```

### Security Best Practices

```bash
# ✅ DO: Use .env files for local development
.env
.env.local
.env.development
.env.production

# ✅ DO: Add .env files to .gitignore
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore

# ✅ DO: Create .env.example as template (committed to git)
# .env.example
REACT_APP_API_URL=
REACT_APP_ANALYTICS_ID=

# ❌ DON'T: Commit .env files with secrets
# ❌ DON'T: Store secrets in client-side code
# ❌ DON'T: Expose API keys in frontend

# ✅ DO: Use server-side endpoints for sensitive operations
# Frontend
async function getData() {
  const res = await fetch('/api/data'); // No API key exposed
  return res.json();
}

# Backend (Next.js API route)
export default async function handler(req, res) {
  const data = await fetch('https://api.example.com', {
    headers: {
      'Authorization': `Bearer ${process.env.SECRET_API_KEY}`
    }
  });
  res.json(await data.json());
}
```

### Different Environments

```bash
# package.json scripts
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "build:staging": "vite build --mode staging",
    "build:prod": "vite build --mode production"
  }
}

# .env.staging
VITE_API_URL=https://staging.example.com
VITE_DEBUG=true

# .env.production
VITE_API_URL=https://api.example.com
VITE_DEBUG=false
```

### Runtime Environment Variables

```javascript
// config.js (loaded at runtime)
window.__CONFIG__ = {
  apiUrl: '__API_URL__',
  debug: '__DEBUG__'
};

// index.html
<script>
  window.__CONFIG__ = {
    apiUrl: '{{API_URL}}',
    debug: {{DEBUG}}
  };
</script>

// app.js
const config = window.__CONFIG__;
console.log(config.apiUrl);

// Docker/Kubernetes can replace these at runtime
```

### Validation

```javascript
// Validate required environment variables at startup
function validateEnv() {
  const required = [
    'REACT_APP_API_URL',
    'REACT_APP_ANALYTICS_ID'
  ];
  
  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}`
    );
  }
}

validateEnv();
```

### CI/CD Integration

```yaml
# GitHub Actions
name: Deploy
on: push

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build
        env:
          REACT_APP_API_URL: ${{ secrets.API_URL }}
          REACT_APP_KEY: ${{ secrets.API_KEY }}
        run: |
          npm install
          npm run build
```

---

## Additional Resources

- [Webpack Documentation](https://webpack.js.org/)
- [Vite Documentation](https://vitejs.dev/)
- [esbuild Documentation](https://esbuild.github.io/)
- [Rollup Documentation](https://rollupjs.org/)
- [Babel Documentation](https://babeljs.io/)
