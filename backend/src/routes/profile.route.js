import express from 'express';
import {
  basicProfile,
  deleteProfileAvatar,
  getProfieInfo,
  getProfileBio,
  updateProfileBio,
  uploadProfileAvatar,
} from '../controller/profile.controller.js';
import { avatarUploader } from '../middleware/avatarUploader.middleware.js';

const router = express.Router();

router.get('/basic', basicProfile);
router.get('/info', getProfieInfo);
router.get('/bio', getProfileBio);
router.post('/bio', updateProfileBio);
router.post('/avatar', avatarUploader, uploadProfileAvatar);
router.delete('/avatar', deleteProfileAvatar);

export default router;
