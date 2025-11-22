// *************** IMPORT CORE ***************
import { useState } from 'react';

// *************** IMPORT LIBRARY ***************
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

// *************** IMPORT LAYOUTS ***************
import AuthLayout from '@/layouts/AuthLayout';

// *************** IMPORT COMPONENTS ***************
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { toast } from 'sonner';
import { authService, extractAuthErrorMessage } from '@/services/authService';

// *************** GLOBAL VARIABLES ***************
const registerSchema = z
  .object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().min(1, 'Email is required').email('Enter a valid email'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Include at least one uppercase letter')
      .regex(/[0-9]/, 'Include at least one number'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

const RegisterPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    setIsSubmitting(true);
    try {
      if (values.password !== values.confirmPassword) {
        toast.error('Password is not match');
        return;
      }

      const payload = {
        name: values.name,
        email: values.email,
        password: values.password,
      };

      const response = await authService.register(payload);

      if (response.status === 'success') {
        toast.success(response.message || 'Account created successfully');
        form.reset();
        navigate('/login');
        return;
      }

      toast.error(response.message || 'Unable to create account');
    } catch (error) {
      toast.error(extractAuthErrorMessage(error, 'Unable to create account'));
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <AuthLayout
      title="Create your Internmatch account"
      subtitle="Join Internmatch where AI connects you with internships that fit your skills, goals, and future career path. Let’s start by getting to know you."
      helperText={
        <span>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary underline-offset-4 hover:underline">
            Sign in
          </Link>
        </span>
      }
      illustration={{
        src: '/assets/images/register_illustration.png',
        alt: 'Students celebrating a successful internship match',
      }}>
      <Form {...form}>
        <form className="flex h-full flex-col gap-6" onSubmit={handleSubmit}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input {...field} autoComplete="given-name" placeholder="Jane" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input {...field} type="password" autoComplete="new-password" placeholder="Create a strong password" />
                </FormControl>
                <FormDescription>Use at least 8 characters with a number and uppercase letter.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm password</FormLabel>
                <FormControl>
                  <Input {...field} type="password" autoComplete="new-password" placeholder="Repeat your password" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isSubmitting} className="mt-4 cursor-pointer">
            {isSubmitting ? <Spinner /> : 'Create account'}
          </Button>
        </form>
      </Form>
    </AuthLayout>
  );
};

export default RegisterPage;
