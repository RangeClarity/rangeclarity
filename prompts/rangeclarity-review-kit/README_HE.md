# RangeClarity — ערכת הכרעת מוצר

מטרת הערכה היא לקבל שתי ביקורות בלתי־תלויות ואז להכריח הכרעה אחת: מהו המוצר, למי הוא מיועד, מה בונים ב־6–8 השבועות הקרובים ומה מוחקים.

## מה כלול

- `01_MASTER_REVIEW_PROMPT.md` — הבריף המלא, עקרונות המוצר, המוקאפים, רובריקת ההחלטה ופורמט התשובה.
- `02_CLAUDE_CODE_PROMPT.md` — מעטפת מוכנה ל־Claude Code עם דגש על דאטה, אמינות והיתכנות production.
- `03_CODEX_PROMPT.md` — מעטפת מוכנה ל־Codex עם דגש על מוצר, UX, בידול ו־build order.
- `04_FINAL_ARBITRATION_PROMPT.md` — פרומפט הכרעה לאחר שמתקבלות שתי הביקורות.
- `mockups/` — ארבעת מסכי הכיוון הנבחר, בשמות ובסדר הנכונים.

## איך להריץ

1. פתח שני sessions חדשים ונפרדים — אחד ב־Claude Code ואחד ב־Codex.
2. העתק את כל התיקייה אל שורש ה־repository, או ספק לכל reviewer את הקבצים והמוקאפים יחד.
3. ב־Claude Code הדבק את `02_CLAUDE_CODE_PROMPT.md`.
4. ב־Codex הדבק את `03_CODEX_PROMPT.md`.
5. אל תראה לאחד את התשובה של השני. המטרה היא independent convergence, לא הסכמה מלאכותית.
6. שמור את שתי התשובות בשלמותן.
7. פתח session שלישי, הדבק את `04_FINAL_ARBITRATION_PROMPT.md`, ואז את שתי הביקורות במקומות המסומנים.

## כלל חשוב

בשלב הזה reviewers לא כותבים קוד. הם רשאים לקרוא את ה־repository, לבדוק את המוקאפים ולחקור מתחרים ומקורות רשמיים. התוצר הנדרש הוא `Product Freeze` ו־`Build Contract` חד־משמעיים. רק אחר כך מתחילים את ה־vertical slice.

## המוקאפים

1. `mockups/01-attention-queue.png` — תור סקירה סופי: מי השתנה ומי נשאר שקט.
2. `mockups/02-queryable-canvas.png` — הכיוון הראשי: בחירת טווח, שאילתה, lenses ו־evidence pins.
3. `mockups/03-business-lens.png` — פירוק תשובה לראיות תומכות, נגדיות וחסרות.
4. `mockups/04-evidence-memory.png` — Previous → Current, שאלות פתוחות ו־review history.

שמות ספקי דאטה, מסמכי אנליסטים ונתוני PLTR שמופיעים במוקאפים הם המחשה בלבד ואינם התחייבות לדיוק, כיסוי או רישוי.
