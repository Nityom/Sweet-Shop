import React, { useState } from 'react';
import { usePurchaseSweet, useDeleteSweet, useRestockSweet } from '../hooks/useSweets';
import type { Sweet } from '../types/sweet';
import EditSweetModal from './EditSweetModal';

interface SweetCardProps {
  sweet: Sweet;
}

const SweetCard: React.FC<SweetCardProps> = ({ sweet }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [purchaseQuantity, setPurchaseQuantity] = useState(1);
  const [restockQuantity, setRestockQuantity] = useState(1);

  const purchaseMutation = usePurchaseSweet();
  const deleteMutation = useDeleteSweet();
  const restockMutation = useRestockSweet();

  const handlePurchase = () => {
    if (purchaseQuantity > sweet.quantity) {
      return;
    }
    purchaseMutation.mutate({
      id: sweet.id,
      data: { quantity: purchaseQuantity },
    });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      deleteMutation.mutate(sweet.id);
    }
  };

  const handleRestock = () => {
    restockMutation.mutate({
      id: sweet.id,
      data: { quantity: restockQuantity },
    });
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
        {sweet.imageUrl && (
          <img
            src={sweet.imageUrl}
            alt={sweet.name}
            className="w-full h-48 object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        )}
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{sweet.name}</h3>
            <span className="text-lg font-bold text-green-600">₹{sweet.price.toFixed(2)}</span>
          </div>
          
          <p className="text-sm text-gray-600 mb-2">{sweet.category}</p>
          
          {sweet.description && (
            <p className="text-sm text-gray-700 mb-4">{sweet.description}</p>
          )}
          
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-gray-600">
              Stock: 
              <span className={`ml-1 font-medium ${sweet.quantity > 10 ? 'text-green-600' : sweet.quantity > 0 ? 'text-yellow-600' : 'text-red-600'}`}>
                {sweet.quantity}
              </span>
            </span>
            {sweet.quantity === 0 && (
              <span className="text-red-500 text-sm font-medium">Out of Stock</span>
            )}
          </div>

          <div className="space-y-3">
            {/* Purchase Section */}
            <div className="flex items-center space-x-2">
              <input
                type="number"
                min="1"
                max={sweet.quantity}
                value={purchaseQuantity}
                onChange={(e) => setPurchaseQuantity(parseInt(e.target.value) || 1)}
                className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
                disabled={sweet.quantity === 0}
              />
              <button
                onClick={handlePurchase}
                disabled={sweet.quantity === 0 || purchaseQuantity > sweet.quantity || purchaseMutation.isPending}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {purchaseMutation.isPending ? 'Purchasing...' : 'Purchase'}
              </button>
            </div>

            {/* Admin Controls - now available to everyone */}
            <div className="border-t pt-3 space-y-2">
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="1"
                  value={restockQuantity}
                  onChange={(e) => setRestockQuantity(parseInt(e.target.value) || 1)}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
                />
                <button
                  onClick={handleRestock}
                  disabled={restockMutation.isPending}
                  className="flex-1 bg-green-600 text-white py-1 px-3 rounded text-sm hover:bg-green-700 disabled:opacity-50"
                >
                  {restockMutation.isPending ? 'Restocking...' : 'Restock'}
                </button>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setIsEditModalOpen(true)}
                  className="flex-1 bg-yellow-600 text-white py-1 px-3 rounded text-sm hover:bg-yellow-700"
                >
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleteMutation.isPending}
                  className="flex-1 bg-red-600 text-white py-1 px-3 rounded text-sm hover:bg-red-700 disabled:opacity-50"
                >
                  {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && (
        <EditSweetModal
          sweet={sweet}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
        />
      )}
    </>
  );
};

export default SweetCard;