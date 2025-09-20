import { Router } from 'express';
import { SweetController } from '../controllers/SweetController';

const router = Router();

// Sweet CRUD operations (no authentication required)
router.post('/', SweetController.createSweet);
router.get('/', SweetController.getAllSweets);
router.get('/search', SweetController.searchSweets);
router.get('/:id', SweetController.getSweetById);
router.put('/:id', SweetController.updateSweet);
router.delete('/:id', SweetController.deleteSweet);

// Inventory management (no authentication required)
router.post('/:id/purchase', SweetController.purchaseSweet);
router.post('/:id/restock', SweetController.restockSweet);

export { router as sweetRoutes };