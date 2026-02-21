const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/jwtAuth');

const examController = require('../controllers/examController');
const sessionController = require('../controllers/sessionController');
const submissionController = require('../controllers/submissionController');
const resultController = require('../controllers/resultController');
const dashboardController = require('../controllers/dashboardController');

router.post('/exams/:examId/start', requireAuth, examController.startExam);
router.post('/sessions/:sessionId/autosave', requireAuth, sessionController.autosave);
router.post('/sessions/:sessionId/submit', requireAuth, submissionController.submitSection);
router.get('/results/:resultId', requireAuth, resultController.getResult);
router.get('/dashboard', requireAuth, dashboardController.getDashboard);

module.exports = router;
