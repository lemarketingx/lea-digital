# ל.א.ה דיגיטל - אתר נחיתה סטטי

אתר תדמית מינימלי ל-ל.א.ה דיגיטל, מותאם לפריסה מהירה דרך GitHub ו-Vercel.

## מה יש כאן

- `index.html`, `styles.css`, `script.js` - עמוד הנחיתה (עברית, RTL), בלי שלב build.
- `assets/` - לוגואים, favicon, צילומי דף הבית של FINZO, תכל׳ס ושלוש המערכות (נתוני דוגמה) ותמונת שיתוף.
- `vercel.json` - כותרות אבטחה. `.vercelignore` - קבצים שלא נפרסים.

## לפני העלאה לאוויר

- להוסיף את הדומיין הסופי ל-`og:image` (כתובת מלאה) ול-canonical.
- אם יש מספר WhatsApp עסקי, להוסיף אותו לאזור יצירת הקשר.

## העלאה ל-GitHub

```bash
git init
git add .
git commit -m "Initial LEA Digital landing page"
git branch -M main
git remote add origin https://github.com/YOUR_USER/lea-digital.git
git push -u origin main
```

## פריסה ב-Vercel

1. פתח Vercel.
2. לחץ Add New Project.
3. בחר את הריפו `lea-digital` מתוך GitHub.
4. Framework Preset: `Other`.
5. Build Command: להשאיר ריק.
6. Output Directory: להשאיר ריק.
7. Deploy.

זה אתר סטטי, לכן אין צורך ב-env vars, דטהבייס או Build מורכב.
