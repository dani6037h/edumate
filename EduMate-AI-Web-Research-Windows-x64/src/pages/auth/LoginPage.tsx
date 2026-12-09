import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { store } from '../../store/appStore';
import type { User, Profile } from '../../types';
import { authenticateLocalAccount } from '../../utils/localAuth';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Mail, Lock, Eye, EyeOff, Sparkles, ShieldCheck } from 'lucide-react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

const loginSchema = z.object({
  email: z.string().trim().min(1, 'ایمیل را وارد کنید.').email('یک ایمیل معتبر وارد کنید.'),
  password: z.string().min(1, 'رمز عبور را وارد کنید.'),
});
type LoginForm = z.infer<typeof loginSchema>;

function createLocalProfile(user: User): Profile {
  return {
    userId: user.id, userName: user.name, email: user.email,
    language: 'fa', theme: 'light', notificationsEnabled: true,
    emailNotifications: false, pushNotifications: false,
  };
}

export function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);
    setNotice('');
    try {
      const user = await authenticateLocalAccount(data.email, data.password);
      if (!user) {
        setNotice('ایمیل یا رمز عبور درست نیست. اگر هنوز حسابی نساخته‌اید، ابتدا ثبت‌نام کنید.');
        return;
      }
      store.login(user, createLocalProfile(user));
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'ورود انجام نشد. دوباره تلاش کنید.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    const user: User = { id: 'demo-user', email: 'demo@edumate.local', name: 'دانشجوی نمونه', createdAt: new Date().toISOString() };
    store.login(user, createLocalProfile(user));
    navigate('/dashboard', { replace: true });
  };

  return (
    <main dir="rtl" className="auth-shell flex min-h-screen items-center justify-center p-4 sm:p-6">
      <div className="auth-frame w-full max-w-md animate-fade-in">
        <header className="auth-brand mb-6 text-center">
          <span className="auth-brand__mark mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-[1.4rem] text-white"><Sparkles size={30} /></span>
          <h1 className="auth-brand__title text-3xl font-extrabold tracking-tight">EduMate AI</h1>
          <p className="auth-brand__subtitle mt-2 text-sm">همراه منظم شما برای برنامه‌ریزی و یادگیری</p>
        </header>

        <section className="auth-glass-card rounded-3xl p-5 sm:p-8">
          <div className="auth-card-heading mb-6"><h2 className="text-xl font-extrabold">ورود به برنامه</h2><p className="mt-1 text-sm">اطلاعات را وارد کنید یا با حساب نمایشی ادامه دهید.</p></div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="relative"><Mail size={18} className="pointer-events-none absolute right-3 top-[2.55rem] text-neutral-400" /><Input label="ایمیل" type="email" placeholder="name@example.com" autoComplete="email" {...register('email')} error={errors.email?.message} className="pr-10" autoFocus /></div>
            <div className="relative"><Lock size={18} className="pointer-events-none absolute right-3 top-[2.55rem] text-neutral-400" /><Input label="رمز عبور" type={showPassword ? 'text' : 'password'} placeholder="رمز عبور" autoComplete="current-password" {...register('password')} error={errors.password?.message} className="pr-10 pl-12" /><Button type="button" variant="glass" size="icon" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'} aria-pressed={showPassword} className="ui-password-toggle">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</Button></div>
            <div className="auth-security-note rounded-xl p-3 text-xs leading-6"><ShieldCheck size={15} className="ml-1 inline" />حساب‌ها فقط روی همین مرورگر ذخیره می‌شوند. رمز با PBKDF2 هش می‌شود، اما این روش جایگزین احراز هویت سروری نیست و نباید از رمزهای مهم یا تکراری استفاده کنید.</div>
            {notice && <p className="text-sm font-semibold text-red-600" role="alert">{notice}</p>}
            <Button type="submit" className="w-full" isLoading={isLoading}>{isLoading ? 'در حال ورود...' : 'ورود'}</Button>
          </form>
          <div className="my-5 flex items-center gap-3"><span className="h-px flex-1 bg-neutral-200" /><span className="text-xs text-neutral-400">یا</span><span className="h-px flex-1 bg-neutral-200" /></div>
          <Button type="button" variant="outline" className="w-full" onClick={handleDemoLogin}>ورود با حساب نمایشی</Button>
          <p className="auth-card-footer mt-6 border-t pt-5 text-center text-sm">حساب ندارید؟ <Link to="/register" className="font-bold text-primary-700 underline decoration-primary-200 underline-offset-4 hover:text-primary-800">ثبت‌نام محلی</Link></p>
          <p className="auth-footnote mt-3 text-center text-xs">برای ورود آزمایشی بدون حساب، از گزینهٔ حساب نمایشی استفاده کنید.</p>
        </section>
      </div>
    </main>
  );
}
