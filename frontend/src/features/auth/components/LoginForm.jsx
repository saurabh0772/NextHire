import React, { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { Loader2, Mail, Lock, User, Building2 } from 'lucide-react';
import { loginUserApi } from '@/features/auth/auth.api';
import { setLoading, setUser } from '@/features/auth/authSlice';
import { ROLES } from '@/constants/roles';

const LoginForm = () => {
    const [input, setInput] = useState({
        email: '',
        password: '',
        role: ROLES.STUDENT,
    });
    const { loading } = useSelector((store) => store.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            dispatch(setLoading(true));
            const data = await loginUserApi(input);
            if (data.success) {
                if (data.token) {
                    localStorage.setItem('token', data.token);
                }
                dispatch(setUser(data));
                navigate('/');
                toast.success(data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Login failed');
        } finally {
            dispatch(setLoading(false));
        }
    };

    return (
        <div>
            <div className="mb-10 text-center lg:text-left">
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                    Welcome Back
                </h1>
                <p className="text-slate-500 font-medium">
                    Please enter your details to sign in.
                </p>
            </div>

            <form onSubmit={submitHandler} className="space-y-6">
                <div className="space-y-2">
                    <Label className="text-slate-700 dark:text-slate-300 font-semibold">
                        Email or Username
                    </Label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                        <Input
                            type="text"
                            value={input.email}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder="Enter your email or username"
                            className="pl-10 h-12 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:border-brand-500 focus:ring-brand-500 rounded-xl transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="text-slate-700 dark:text-slate-300 font-semibold">
                        Password
                    </Label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                        <Input
                            type="password"
                            value={input.password}
                            name="password"
                            onChange={changeEventHandler}
                            placeholder="Enter your password"
                            className="pl-10 h-12 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:border-brand-500 focus:ring-brand-500 rounded-xl transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-3 pt-2">
                    <Label className="text-slate-700 dark:text-slate-300 font-semibold">
                        I am a...
                    </Label>
                    <div className="grid grid-cols-2 gap-4">
                        <div
                            onClick={() => setInput((prev) => ({ ...prev, role: ROLES.STUDENT }))}
                            className={`relative flex items-center justify-center p-4 rounded-xl border-2 transition-all cursor-pointer ${
                                input.role === ROLES.STUDENT
                                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                        >
                            <div className="text-center">
                                <User
                                    className={`h-6 w-6 mx-auto mb-2 ${
                                        input.role === ROLES.STUDENT
                                            ? 'text-brand-600 dark:text-brand-400'
                                            : 'text-slate-400'
                                    }`}
                                />
                                <span
                                    className={`font-semibold ${
                                        input.role === ROLES.STUDENT
                                            ? 'text-brand-700 dark:text-brand-300'
                                            : 'text-slate-500'
                                    }`}
                                >
                                    Candidate
                                </span>
                            </div>
                        </div>

                        <div
                            onClick={() => setInput((prev) => ({ ...prev, role: ROLES.RECRUITER }))}
                            className={`relative flex items-center justify-center p-4 rounded-xl border-2 transition-all cursor-pointer ${
                                input.role === ROLES.RECRUITER
                                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                        >
                            <div className="text-center">
                                <Building2
                                    className={`h-6 w-6 mx-auto mb-2 ${
                                        input.role === ROLES.RECRUITER
                                            ? 'text-brand-600 dark:text-brand-400'
                                            : 'text-slate-400'
                                    }`}
                                />
                                <span
                                    className={`font-semibold ${
                                        input.role === ROLES.RECRUITER
                                            ? 'text-brand-700 dark:text-brand-300'
                                            : 'text-slate-500'
                                    }`}
                                >
                                    Recruiter
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <Button
                    type="submit"
                    disabled={loading || !input.email || !input.password}
                    className="w-full h-12 text-base font-bold bg-brand-600 hover:bg-brand-700 text-white rounded-xl transition-all shadow-md shadow-brand-500/20 hover:-translate-y-0.5 mt-4"
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Authenticating...
                        </>
                    ) : (
                        'Sign In'
                    )}
                </Button>

                <p className="text-center text-sm font-medium text-slate-500 pt-4">
                    Don&apos;t have an account?{' '}
                    <Link
                        to="/signup"
                        className="text-brand-600 dark:text-brand-400 hover:underline"
                    >
                        Create one now
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default LoginForm;

