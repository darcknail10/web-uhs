This is a [Next.js](https://nextjs.org) project bootstrapped with
[`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).
 
## Prerequisite

### Software

- VS Code
- Git Bash
- Node v22.11.0

### VSCode Extensions

- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- GitLens — Git supercharged
- Auto Close Tag
- Auto Rename Tag
- CSS Peek
- Prettier - Code formatter
- ESLint
- Husky
- Multiple cursor case preserve
- psioniq File Header

### VSCode Settings

Add these to your VSCode **settings.json**.

```json
{
  "editor.tabSize": 2,
  "psi-header.changes-tracking": {
    "isActive": true,
    "modAuthor": "Modified By: ",
    "modDate": "Last Modified: ",
    "modDateFormat": "MMMM Do YYYY, h:mm:ss a",
    "include": [],
    "exclude": ["markdown", "jsonc"],
    "excludeGlob": ["out/**", "src/**/*.xyz"],
    "autoHeader": "autoSave"
  },
  "psi-header.variables": [
    [
      "author",
      "<Replace this with your name!!!> (Replace this with your email!!!)"
    ]
  ],
  "psi-header.templates": [
    {
      "language": "*",
      "template": [
        "Created Date: <<filecreated('MMMM Do YYYY, h:mm:ss a')>>",
        "Author: <<author>>",
        "Last Modified: ",
        "Modified By: "
      ]
    }
  ],
  "typescript.updateImportsOnFileMove.enabled": "always",
  "javascript.updateImportsOnFileMove.enabled": "always",
  "[typescriptreact]": {
    "editor.defaultFormatter": "rvest.vs-code-prettier-eslint"
  },
  "editor.formatOnSave": true,
  "files.autoSave": "afterDelay"
}
```

## Getting Started

Create your **.env.local** file in the root folder and add the following
environment variable:

```bash
NEXT_PUBLIC_SUBSCRIPTION_KEY='XXXXX' # value will be given later
```

Install development packages:

```bash
yarn install
```

Prepare husky for Git pre-push hook

```bash
yarn prepare
```

Run the development server:

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the
result.
