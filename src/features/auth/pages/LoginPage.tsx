// *************** IMPORT CORE ***************
import { useState } from 'react';

// *************** IMPORT LIBRARY ***************
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

// *************** IMPORT LAYOUTS ***************
import AuthLayout from '@/layouts/AuthLayout';

// *************** IMPORT COMPONENTS ***************
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Spinner } from '@/components/ui/spinner';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { authService, extractAuthErrorMessage } from '@/services/authService';

// *************** GLOBAL VARIABLES ***************
const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});
type LoginFormValues = z.infer<typeof loginSchema>;

/**
 * LoginPage component renders a login form for user authentication.
 * It uses react-hook-form and zod for form validation, and manages a loading state on submit.
 *
 * @returns {JSX.Element} The rendered login page component.
 */
const LoginPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    setIsSubmitting(true);
    try {
      const response = await authService.login<{ token?: string }>(values);

      if (response.status === 'success') {
        const token = response.data?.token;
        if (token) {
          localStorage.setItem('authToken', token);
        }

        toast.success(response.message || 'Signed in successfully');
        navigate('/');
        return;
      }

      toast.error(response.message || 'Unable to sign in');
    } catch (error) {
      toast.error(extractAuthErrorMessage(error, 'Unable to sign in'));
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue discovering tailored internship opportunities and career resources."
      helperText={
        <span>
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-medium text-primary underline-offset-4 hover:underline">
            Create one instead
          </Link>
        </span>
      }
      illustration={{
        src: '/assets/images/login_illustration.png',
        alt: 'Illustration of students preparing for internships',
      }}>
      <Form {...form}>
        <form className="flex h-full flex-col gap-6" onSubmit={handleSubmit}>
          <div className="space-y-5">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email address</FormLabel>
                  <FormControl>
                    <Input {...field} type="email" autoComplete="email" placeholder="you@example.com" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel>Password</FormLabel>
                    <Button type="button" variant="link" size="sm" className="px-0">
                      Forgot password?
                    </Button>
                  </div>
                  <FormControl>
                    <Input {...field} type="password" autoComplete="current-password" placeholder="Enter your password" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isSubmitting} className="mt-4 cursor-pointer">
            {isSubmitting ? <Spinner className="size-8" /> : 'Sign in'}
          </Button>
        </form>
      </Form>
    </AuthLayout>
  );
};

// *************** EXPORT MODULES ***************
export default LoginPage;
