const express = require('express');
const router = express.Router();
const { createProject, getProjects,getProjectById, updateProject } = require('../controllers/projectController');
const {protect} = require('../middleware/authMiddleware');

router.post('/', protect, createProject);
router.get('/', protect, getProjects);
router.get('/:id', protect, getProjectById);
router.put('/:id', protect, updateProject);
module.exports = router;