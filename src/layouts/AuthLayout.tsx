import type { ReactNode } from 'react';

type IllustrationConfig = {
  src: string;
  alt?: string;
};

type AuthLayoutProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  helperText?: ReactNode;
  children: ReactNode;
  illustration: IllustrationConfig;
};

const AuthLayout = ({ title, subtitle, helperText, children, illustration }: AuthLayoutProps) => {
  const { src, alt = '' } = illustration;

  return (
    <div className="w-full flex justify-center h-full bg-linear-to-br from-[#e0ebff] to-[#f6f9ff]">
      <div className="flex h-svh flex-col overflow-hidden bg-background text-foreground lg:grid lg:grid-cols-2 lg:h-dvh max-w-[1440px] items-center justify-center">
        <aside className="relative hidden h-full overflow-hidden bg-muted lg:block">
          <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
        </aside>

        <main className="flex flex-col px-6 py-8 sm:px-12 sm:py-10 lg:px-16">
          <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6">
            <header className="space-y-4 text-left">
              <h1 className="text-2xl font-semibold tracking-tight text-primary sm:text-4xl">{title}</h1>
              {subtitle ? <p className="text-base text-muted-foreground sm:text-md">{subtitle}</p> : null}
              {helperText ? <div className="text-xs text-muted-foreground">{helperText}</div> : null}
            </header>

            <section>{children}</section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AuthLayout;
