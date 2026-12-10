import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getCompanyByIdApi } from '@/features/companies/company.api';
import { setSingleCompany } from '@/features/companies/companySlice';

const useGetCompanyById = (companyId) => {
    const dispatch = useDispatch();

    useEffect(() => {
        if (!companyId) return;

        const fetchSingleCompany = async () => {
            try {
                const data = await getCompanyByIdApi(companyId);
                if (data.success) {
                    dispatch(setSingleCompany(data.company));
                }
            } catch (error) {
                console.log(error);
            }
        };

        fetchSingleCompany();
    }, [companyId, dispatch]);
};

export default useGetCompanyById;

