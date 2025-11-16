// ESLint配置文件 - 用于ESLint 9.x
// Vue 3 + TypeScript 项目的完整ESLint配置

// 使用ESLint 9.x的flat配置格式
import eslintPluginVue from "eslint-plugin-vue";
import typescriptEslintParser from "@typescript-eslint/parser";
import typescriptEslintPlugin from "@typescript-eslint/eslint-plugin";

export default [
  // 基础配置 - 适用于所有文件
  {
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
      globals: {
        browser: true,
        node: true,
        es2021: true
      }
    },
    rules: {
      "no-console": process.env.NODE_ENV === "production" ? "error" : "warn",
      "no-debugger": process.env.NODE_ENV === "production" ? "error" : "warn"
    }
  },
  
  // JavaScript文件配置
  {
    files: ["**/*.{js,jsx}"],
    rules: {
      "eqeqeq": ["error", "always"],
      "semi": ["error", "always"],
      "quotes": ["error", "double"],
      "indent": ["error", 2, { "SwitchCase": 1 }]
    }
  },
  
  // TypeScript文件配置
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: typescriptEslintParser
    },
    plugins: {
      "@typescript-eslint": typescriptEslintPlugin
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "@typescript-eslint/ban-ts-comment": "warn"
    }
  },
  
  // Vue文件配置 - 使用eslint-plugin-vue提供的flat配置
  ...eslintPluginVue.configs["flat/recommended"],
  
  // Vue文件的自定义规则覆盖
  {
    files: ["**/*.vue"],
    languageOptions: {
      parserOptions: {
        parser: typescriptEslintParser // 为Vue文件中的script标签配置TypeScript解析器
      }
    },
    rules: {
      "vue/multi-word-component-names": "off",
      "vue/no-unused-vars": "warn",
      "vue/require-default-prop": "warn",
      "vue/first-attribute-linebreak": "off",
      "vue/max-attributes-per-line": "off",
      "vue/html-self-closing": ["error", {
        html: {
          void: "any", // 允许HTML void元素（如img）使用自闭合语法
          normal: "never",
          component: "always"
        }
      }]
    }
  },
  
  // 忽略文件配置
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      "dist-ssr/**",
      "*.local",
      "*.log",
      ".eslintcache",
      ".prettiercache",
      "vite.config.ts",
      "tsconfig*.json"
    ]
  }
];