import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { store } from '../../store/appStore';
import type { Profile } from '../../types';
import { registerLocalAccount } from '../../utils/localAuth';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Mail, Lock, Eye, EyeOff, Sparkles, User as UserIcon, ShieldCheck } from 'lucide-react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

const registerSchema = z.object({
  name: z.string().trim().min(1, 'نام خود را وارد کنید.').max(60, 'نام بیش از حد طولانی است.'),
  email: z.string().trim().email('یک ایمیل معتبر وارد کنید.'),
  password: z.string().min(6, 'رمز عبور باید حداقل ۶ نویسه باشد.'),
  confirmPassword: z.string().min(1, 'تکرار رمز عبور را وارد کنید.'),
}).refine(data => data.password === data.confirmPassword, { message: 'رمز عبور و تکرار آن یکسان نیستند.', path: ['confirmPassword'] });
type RegisterForm = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema), defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    setNotice('');
    try {
      const user = await registerLocalAccount(data.name, data.email, data.password);
      const profile: Profile = {
        userId: user.id, userName: user.name, email: user.email, language: 'fa', theme: 'light',
        notificationsEnabled: true, emailNotifications: false, pushNotifications: false,
      };
      store.login(user, profile);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'ساخت حساب انجام نشد. دوباره تلاش کنید.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main dir="rtl" className="auth-shell flex min-h-screen items-center justify-center p-4 sm:p-6">
      <div className="auth-frame w-full max-w-md animate-fade-in">
        <header className="auth-brand mb-6 text-center">
          <span className="auth-brand__mark mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-[1.4rem] text-white"><Sparkles size={30} /></span>
          <h1 className="auth-brand__title text-3xl font-extrabold tracking-tight">ساخت حساب محلی</h1>
          <p className="auth-brand__subtitle mt-2 text-sm">فضای یادگیری خودت را در EduMate آماده کن</p>
        </header>
        <section className="auth-glass-card rounded-3xl p-5 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="relative"><UserIcon size={18} className="pointer-events-none absolute right-3 top-[2.55rem] text-neutral-400" /><Input label="نام نمایشی" placeholder="نام و نام خانوادگی" autoComplete="name" {...register('name')} error={errors.name?.message} className="pr-10" autoFocus /></div>
            <div className="relative"><Mail size={18} className="pointer-events-none absolute right-3 top-[2.55rem] text-neutral-400" /><Input label="ایمیل" type="email" placeholder="name@example.com" autoComplete="email" {...register('email')} error={errors.email?.message} className="pr-10" /></div>
            <div className="relative"><Lock size={18} className="pointer-events-none absolute right-3 top-[2.55rem] text-neutral-400" /><Input label="رمز عبور" type={showPassword ? 'text' : 'password'} placeholder="حداقل ۶ نویسه" autoComplete="new-password" {...register('password')} error={errors.password?.message} className="pr-10 pl-12" /><Button type="button" variant="glass" size="icon" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'} aria-pressed={showPassword} className="ui-password-toggle">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</Button></div>
            <div className="relative"><Lock size={18} className="pointer-events-none absolute right-3 top-[2.55rem] text-neutral-400" /><Input label="تکرار رمز عبور" type={showPassword ? 'text' : 'password'} placeholder="رمز عبور را دوباره وارد کنید" autoComplete="new-password" {...register('confirmPassword')} error={errors.confirmPassword?.message} className="pr-10" /></div>
            <div className="auth-security-note rounded-xl p-3 text-xs leading-6"><ShieldCheck size={15} className="ml-1 inline" />حساب فقط روی همین مرورگر ساخته می‌شود. رمز به‌صورت متن ساده ذخیره نمی‌شود و با PBKDF2 هش می‌شود؛ بااین‌حال این سامانه احراز هویت سروری نیست و برای رمزهای مهم از آن استفاده نکنید.</div>
            {notice && <p className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700" role="alert">{notice}</p>}
            <Button type="submit" className="w-full" isLoading={isLoading}><Sparkles size={16} />{isLoading ? 'در حال ساخت حساب...' : 'ساخت حساب'}</Button>
          </form>
          <p className="auth-card-footer mt-6 border-t pt-5 text-center text-sm">از قبل حساب دارید؟ <Link to="/login" className="font-bold text-primary-700 underline decoration-primary-200 underline-offset-4 hover:text-primary-800">وارد شوید</Link></p>
        </section>
      </div>
    </main>
  );
}
