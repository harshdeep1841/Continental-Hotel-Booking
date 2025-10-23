const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Login routes
router.get('/login', adminController.getLogin);
router.post('/login', adminController.postLogin);
router.get('/logout', adminController.logout);

// Dashboard route
router.get('/dashboard', adminController.getDashboard);

// Hotel routes
router.get('/hotels', adminController.getHotels);
router.get('/hotels/create', adminController.getCreateHotel);

router.post('/hotels/create', adminController.postCreateHotel);
router.get('/hotels/edit/:id', adminController.getEditHotel);
router.post('/hotels/edit/:id', adminController.postEditHotel);
router.post('/hotels/delete/:id', adminController.deleteHotel);

// Room routes
router.get('/rooms', adminController.getRooms);
router.get('/rooms/create', adminController.getCreateRoom);
router.post('/rooms/create', adminController.postCreateRoom);
router.get('/rooms/edit/:id', adminController.getEditRoom);
router.post('/rooms/edit/:id', adminController.postEditRoom);
router.post('/rooms/delete/:id', adminController.deleteRoom);

module.exports = router;
