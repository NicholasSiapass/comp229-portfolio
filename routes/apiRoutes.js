const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const Project = require('../models/Project');
const Qualification = require('../models/Qualification');
const { createCrudHandlers } = require('../controllers/crudController');
const { requireSignin, isAdmin } = require('../middleware/auth');

const mountCrudRoutes = (path, Model) => {
  const h = createCrudHandlers(Model);
  router.get(`/${path}`, requireSignin, h.getAll);
  router.get(`/${path}/:id`, requireSignin, h.getById);
  router.post(`/${path}`, requireSignin, isAdmin, h.create);
  router.put(`/${path}/:id`, requireSignin, isAdmin, h.update);
  router.delete(`/${path}/:id`, requireSignin, isAdmin, h.remove);
};

mountCrudRoutes('contacts', Contact);
mountCrudRoutes('projects', Project);
mountCrudRoutes('qualifications', Qualification);

module.exports = router;
