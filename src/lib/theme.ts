export const THEME_KEY = "ai_course_theme";
export const THEME_EVENT = "ai-course-theme";

export type Theme = "light" | "dark";

export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(e){}})();`;
