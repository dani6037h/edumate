import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('EduMate AI runtime error:', error, info.componentStack);
  }

  private recover = (): void => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main dir="rtl" className="flex min-h-screen items-center justify-center bg-neutral-50 p-5">
          <section className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-7 text-center shadow-xl">
            <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><AlertTriangle size={27} /></span>
            <h1 className="text-xl font-extrabold text-neutral-900">بخشی از برنامه با خطا روبه‌رو شد</h1>
            <p className="mt-2 text-sm leading-7 text-neutral-600">اطلاعات ذخیره‌شده حذف نشده‌اند. صفحه را دوباره بارگذاری کنید؛ اگر خطا تکرار شد، فایل گزارش خطا را برای پشتیبانی نگه دارید.</p>
            <Button className="mt-5 w-full" onClick={this.recover}><RefreshCw size={17} />بارگذاری دوباره</Button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}
