import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getAllCompaniesApi } from '@/features/companies/company.api';
import { setCompanies } from '@/features/companies/companySlice';

const useGetAllCompanies = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const data = await getAllCompaniesApi();
                if (data.success) {
                    dispatch(setCompanies(data.companies));
                }
            } catch (error) {
                console.log(error);
            }
        };

        fetchCompanies();
    }, [dispatch]);
};

export default useGetAllCompanies;

