import React, { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { Loader2, Mail, Lock, User, Building2, Phone, Upload } from 'lucide-react';
import { registerUserApi } from '@/features/auth/auth.api';
import { setLoading, setUser } from '@/features/auth/authSlice';
import { ROLES } from '@/constants/roles';

const SignupForm = () => {
    const [input, setInput] = useState({
        fullname: '',
        email: '',
        phoneNumber: '',
        password: '',
        role: ROLES.STUDENT,
        file: '',
    });
    const { loading } = useSelector((store) => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('fullname', input.fullname);
        formData.append('email', input.email);
        formData.append('phoneNumber', input.phoneNumber);
        formData.append('password', input.password);
        formData.append('role', input.role);
        if (input.file) {
            formData.append('file', input.file);
        }

        try {
            dispatch(setLoading(true));
            const data = await registerUserApi(formData);
            if (data.success) {
                if (data.user && data.token) {
                    localStorage.setItem('token', data.token);
                    dispatch(setUser(data));
                    navigate('/');
                } else {
                    navigate('/login');
                }
                toast.success(data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Signup failed');
        } finally {
            dispatch(setLoading(false));
        }
    };

    return (
        <div>
            <div className="mb-8 text-center lg:text-left">
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                    Create Account
                </h1>
                <p className="text-slate-500 font-medium">
                    Join NextHire and unlock your potential.
                </p>
            </div>

            <form onSubmit={submitHandler} className="space-y-5">
                <div className="space-y-2">
                    <Label className="text-slate-700 dark:text-slate-300 font-semibold">
                        Full Name
                    </Label>
                    <div className="relative">
                        <User className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                        <Input
                            type="text"
                            value={input.fullname}
                            name="fullname"
                            onChange={changeEventHandler}
                            placeholder="John Doe"
                            className="pl-10 h-12 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:border-brand-500 focus:ring-brand-500 rounded-xl transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="text-slate-700 dark:text-slate-300 font-semibold">
                        Email address
                    </Label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                        <Input
                            type="email"
                            value={input.email}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder="john@example.com"
                            className="pl-10 h-12 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:border-brand-500 focus:ring-brand-500 rounded-xl transition-all"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                        <Label className="text-slate-700 dark:text-slate-300 font-semibold">
                            Phone Number
                        </Label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                            <Input
                                type="text"
                                value={input.phoneNumber}
                                name="phoneNumber"
                                onChange={changeEventHandler}
                                placeholder="9876543210"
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
                                placeholder="••••••••"
                                className="pl-10 h-12 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:border-brand-500 focus:ring-brand-500 rounded-xl transition-all"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-3 pt-2">
                    <Label className="text-slate-700 dark:text-slate-300 font-semibold">
                        I am a...
                    </Label>
                    <div className="grid grid-cols-2 gap-4">
                        <div
                            onClick={() => setInput((prev) => ({ ...prev, role: ROLES.STUDENT }))}
                            className={`relative flex items-center justify-center p-3 rounded-xl border-2 transition-all cursor-pointer ${
                                input.role === ROLES.STUDENT
                                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                        >
                            <div className="text-center flex items-center gap-2">
                                <User
                                    className={`h-5 w-5 ${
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
                            className={`relative flex items-center justify-center p-3 rounded-xl border-2 transition-all cursor-pointer ${
                                input.role === ROLES.RECRUITER
                                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                        >
                            <div className="text-center flex items-center gap-2">
                                <Building2
                                    className={`h-5 w-5 ${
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

                <div className="space-y-2">
                    <Label className="text-slate-700 dark:text-slate-300 font-semibold">
                        Profile Photo (Optional)
                    </Label>
                    <div className="flex items-center gap-3">
                        <Label
                            htmlFor="file-upload"
                            className="cursor-pointer flex items-center justify-center gap-2 h-12 px-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-brand-500 dark:hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all text-sm font-medium text-slate-600 dark:text-slate-400 w-full"
                        >
                            <Upload className="h-4 w-4" />
                            {input.file ? input.file.name : 'Choose a file...'}
                        </Label>
                        <Input
                            id="file-upload"
                            accept="image/*"
                            type="file"
                            onChange={changeFileHandler}
                            className="hidden"
                        />
                    </div>
                </div>

                <Button
                    type="submit"
                    disabled={
                        loading ||
                        !input.email ||
                        !input.password ||
                        !input.fullname ||
                        !input.phoneNumber
                    }
                    className="w-full h-12 text-base font-bold bg-brand-600 hover:bg-brand-700 text-white rounded-xl transition-all shadow-md shadow-brand-500/20 hover:-translate-y-0.5 mt-4"
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Creating Account...
                        </>
                    ) : (
                        'Create Account'
                    )}
                </Button>

                <p className="text-center text-sm font-medium text-slate-500 pt-4">
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        className="text-brand-600 dark:text-brand-400 hover:underline"
                    >
                        Sign in instead
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default SignupForm;

