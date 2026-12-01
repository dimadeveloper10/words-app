import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AuthLayout } from './features/auth/components/AuthLayout';
import { LoginPage } from './features/auth/LoginPage';
import { RegisterPage } from './features/auth/RegisterPage';
import { RequireAuth } from './features/auth/components/RequireAuth';
import { AppLayout } from './components/AppLayout';
import { CatalogLoader } from './components/CatalogLoader';
import { CompileWordAudioPage } from './features/exercises/compile-word-audio/CompileWordAudioPage';
import { CompileWordPage } from './features/exercises/compile-word/CompileWordPage';
import { SelectTranslationPage } from './features/exercises/select-translation/SelectTranslationPage';
import { HomePage } from './features/home/HomePage';
import { LessonPage } from './features/lessons/LessonPage';
import { LessonsPage } from './features/lessons/LessonsPage';
import { LessonWordsPage } from './features/words/LessonWordsPage';
import { TopicPage } from './features/topics/TopicPage';
import { TopicsPage } from './features/topics/TopicsPage';

export const router = createBrowserRouter([
  {
    element: <RequireAuth />,
    children: [
      {
        element: <CatalogLoader />,
        children: [
          {
            element: <AppLayout />,
            children: [
              { path: '/', element: <HomePage /> },
              { path: '/topics', element: <TopicsPage /> },
              { path: '/topics/:topicId', element: <TopicPage /> },
              { path: '/lessons', element: <LessonsPage /> },
              { path: '/lessons/:lessonId', element: <LessonPage /> },
            ],
          },
          { path: '/lessons/:lessonId/words', element: <LessonWordsPage /> },
          {
            path: '/lessons/:lessonId/compile-word',
            element: <CompileWordPage />,
          },
          {
            path: '/lessons/:lessonId/compile-word-audio',
            element: <CompileWordAudioPage />,
          },
          {
            path: '/lessons/:lessonId/select-translation',
            element: <SelectTranslationPage />,
          },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);
