import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Building2, Globe2, MapPin, FileImage, Loader2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import {
    registerCompanyApi,
    updateCompanyApi,
    getCompanyByIdApi,
} from '@/features/companies/company.api';
import { setSingleCompany } from '@/features/companies/companySlice';
import { ensureHttpsCloudinaryUrl } from '@/lib/utils';

const CompanyForm = ({ mode = 'create', companyId = null }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { singleCompany } = useSelector((store) => store.company);

    const [companyName, setCompanyName] = useState('');
    const [loading, setLoading] = useState(false);
    const [input, setInput] = useState({
        name: '',
        description: '',
        website: '',
        location: '',
        file: null,
    });

    useEffect(() => {
        if (mode === 'edit' && singleCompany) {
            setInput({
                name: singleCompany?.name || '',
                description: singleCompany?.description || '',
                website: singleCompany?.website || '',
                location: singleCompany?.location || '',
                file: null,
            });
        }
    }, [mode, singleCompany]);

    const registerNewCompany = async () => {
        try {
            const data = await registerCompanyApi(companyName);
            if (data?.success) {
                dispatch(setSingleCompany(data.company));
                toast.success(data.message);
                navigate(`/recruiter/companies/${data?.company?._id}`);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Something went wrong');
        }
    };

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const changeFileHandler = (e) => {
        const file = e.target.files?.[0];
        setInput({ ...input, file });
    };

    const submitEditHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', input.name);
        formData.append('description', input.description);
        formData.append('website', input.website);
        formData.append('location', input.location);
        if (input.file) {
            formData.append('file', input.file);
        }

        try {
            setLoading(true);
            const data = await updateCompanyApi(companyId, formData);
            if (data.success) {
                toast.success(data.message);
                const companyData = await getCompanyByIdApi(companyId);
                if (companyData.success) {
                    setInput({
                        name: companyData.company.name || '',
                        description: companyData.company.description || '',
                        website: companyData.company.website || '',
                        location: companyData.company.location || '',
                        file: companyData.company.file || null,
                    });
                    dispatch(setSingleCompany(companyData.company));
                }
                navigate('/recruiter/companies');
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Failed to update company');
        } finally {
            setLoading(false);
        }
    };

    if (mode === 'create') {
        return (
            <div className="space-y-8">
                <div className="space-y-3">
                    <Label className="text-slate-700 dark:text-slate-300 font-bold text-base">
                        Company Name
                    </Label>
                    <Input
                        type="text"
                        className="h-14 text-lg px-5 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-brand-500 focus:ring-brand-500 rounded-xl transition-all"
                        placeholder="e.g. Acme Corporation, TechFlow"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                    />
                    <p className="text-sm text-slate-500 font-medium">
                        This will be your company&apos;s public name on NextHire. You can update this later.
                    </p>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/50 mt-8">
                    <Button
                        variant="outline"
                        onClick={() => navigate('/recruiter/companies')}
                        className="h-12 px-6 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold rounded-xl"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={registerNewCompany}
                        className="h-12 px-8 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-md shadow-brand-500/20 hover:-translate-y-0.5 transition-all"
                        disabled={!companyName}
                    >
                        Continue to Setup
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={submitEditHandler} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                    <Label className="text-slate-700 dark:text-slate-300 font-bold">
                        Company Name
                    </Label>
                    <div className="relative">
                        <Building2 className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                        <Input
                            type="text"
                            name="name"
                            value={input.name}
                            onChange={changeEventHandler}
                            className="pl-12 h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl focus:border-brand-500 focus:ring-brand-500 transition-all font-medium"
                            placeholder="Enter company name"
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    <Label className="text-slate-700 dark:text-slate-300 font-bold">Website</Label>
                    <div className="relative">
                        <Globe2 className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                        <Input
                            type="text"
                            name="website"
                            value={input.website}
                            onChange={changeEventHandler}
                            className="pl-12 h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl focus:border-brand-500 focus:ring-brand-500 transition-all font-medium"
                            placeholder="https://example.com"
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    <Label className="text-slate-700 dark:text-slate-300 font-bold">Location</Label>
                    <div className="relative">
                        <MapPin className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                        <Input
                            type="text"
                            name="location"
                            value={input.location}
                            onChange={changeEventHandler}
                            className="pl-12 h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl focus:border-brand-500 focus:ring-brand-500 transition-all font-medium"
                            placeholder="City, Country"
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    <Label className="text-slate-700 dark:text-slate-300 font-bold">
                        Company Logo
                    </Label>
                    <div className="relative">
                        <FileImage className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                        <Input
                            type="file"
                            accept="image/*"
                            onChange={changeFileHandler}
                            className="pl-12 h-12 pt-2.5 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-300 rounded-xl focus:border-brand-500 focus:ring-brand-500 file:mr-4 file:py-1 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-600 hover:file:bg-brand-100 dark:file:bg-brand-900/30 dark:file:text-brand-400 cursor-pointer"
                        />
                    </div>
                    {singleCompany?.logo && (
                        <div className="mt-2 w-24 h-24 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-800">
                            <img
                                src={ensureHttpsCloudinaryUrl(singleCompany.logo)}
                                alt="Company Logo"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    )}
                </div>
            </div>

            <div className="space-y-3">
                <Label className="text-slate-700 dark:text-slate-300 font-bold">Description</Label>
                <Textarea
                    name="description"
                    value={input.description}
                    onChange={changeEventHandler}
                    className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl focus:border-brand-500 focus:ring-brand-500 transition-all font-medium min-h-[120px] p-4"
                    placeholder="Tell us about your company, its mission, and culture..."
                />
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <Button
                    type="submit"
                    className="w-full sm:w-auto px-8 h-12 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-md shadow-brand-500/20 hover:-translate-y-0.5 transition-all"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Saving Changes...
                        </>
                    ) : (
                        'Save Company Profile'
                    )}
                </Button>
            </div>
        </form>
    );
};

export default CompanyForm;

