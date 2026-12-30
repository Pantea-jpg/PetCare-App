import { Session } from "@supabase/supabase-js";
import {
  createContext,
  ReactNode,
  useState,
  useEffect,
  useContext,
} from "react";
import { supabase } from "../services/supabase";
import {
  hasNotificationPermission,
  rescheduleVaccinationReminders,
} from "../services/notifications.service";
import { getRemindersEnabled } from "../services/storage.service";

interface AuthContextType {
  session: Session | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  loading: true,
});

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  //این لودینگ برای وقتیه که کاربر اپ رو باز میکنه. داره چک میکنه که کاربر وارد شده و سشن معتبر داره؟

  useEffect(() => {
    const getSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          console.error("Error getting session:", error.message);
          return;
        }

        setSession(data.session);
      } catch (error) {
        console.error("Unexpected error:", error);
      } finally {
        setLoading(false);
      }
    };

    getSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
      //       فرض کن کاربر از کامپوننت AuthProvider خارج بشه، ولی Listener همچنان فعال بمونه.
      // ممکنه Listenerهای اضافی ایجاد بشن و باعث مصرف منابع یا اجرای Callback های غیرضروری بشن.
    };
  }, []);

  //وقتی کاربر وارد شده، نوتیفیکیشن‌ها را دوباره تنظیم می‌کند
  useEffect(() => {
    if (!session?.user.id) return;

    const restoreReminders = async () => {
      try {
        const remindersEnabled = await getRemindersEnabled();

        if (!remindersEnabled) return;

        const hasPermission = await hasNotificationPermission();

        if (!hasPermission) return;

        await rescheduleVaccinationReminders();
        // مثلاً فرض کن کاربر برنامه رو بسته و دوباره باز کرده
        // می‌خوایم نوتیفیکیشنهای مربوط به واکسن همچنان به‌درستی زمان‌بندی شده باشن.
      } catch (error) {
        console.error("Error restoring vaccination reminders:", error);
      }
    };

    restoreReminders();
  }, [session?.user.id]);

  return (
    <AuthContext.Provider value={{ session, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
