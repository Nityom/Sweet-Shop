import React, { useState } from 'react';
import Layout from '../components/Layout';
import SweetCard from '../components/SweetCard';
import CreateSweetModal from '../components/CreateSweetModal';
import SearchBar from '../components/SearchBar';
import { useSweets, useSearchSweets } from '../hooks/useSweets';
import type { SearchParams } from '../types/sweet';

const SweetShopPage: React.FC = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchParams, setSearchParams] = useState<SearchParams>({});
  const [isSearching, setIsSearching] = useState(false);

  const { data: sweetsData, isLoading: isLoadingSweets } = useSweets();
  const { data: searchData, isLoading: isSearchLoading } = useSearchSweets(searchParams);

  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
    setIsSearching(Object.keys(params).length > 0);
  };

  const clearSearch = () => {
    setSearchParams({});
    setIsSearching(false);
  };

  const currentData = isSearching ? searchData : sweetsData;
  const isLoading = isSearching ? isSearchLoading : isLoadingSweets;

  return (
    <Layout>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-2xl font-semibold text-gray-900">Sweet Shop</h1>
            <p className="mt-2 text-sm text-gray-700">
              Browse and manage our delicious collection of sweets
            </p>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
            >
              Add Sweet
            </button>
          </div>
        </div>

        <div className="mt-8">
          <SearchBar onSearch={handleSearch} onClear={clearSearch} isSearching={isSearching} />
        </div>

        {isLoading ? (
          <div className="mt-8 flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <div className="mt-8">
            {currentData?.data?.sweets && currentData.data.sweets.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {currentData.data.sweets.map((sweet) => (
                  <SweetCard key={sweet.id} sweet={sweet} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-500">
                  {isSearching ? (
                    <div>
                      <p className="text-lg">No sweets found matching your search criteria.</p>
                      <button
                        onClick={clearSearch}
                        className="mt-2 text-indigo-600 hover:text-indigo-500"
                      >
                        Clear search
                      </button>
                    </div>
                  ) : (
                    <p className="text-lg">No sweets available at the moment.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Create Sweet Modal */}
        {isCreateModalOpen && (
          <CreateSweetModal
            isOpen={isCreateModalOpen}
            onClose={() => setIsCreateModalOpen(false)}
          />
        )}
      </div>
    </Layout>
  );
};

export default SweetShopPage;