import db from '../config/db.js';
let tasks = [];

// @desc --> Get all tasks
// @route --> GET /tasks
export const getTasks = (req, res) => {
    
    const { status, search, sortBy, order } = req.query;

    let result = [...tasks];

    if(status) {
        const validStatus = ['to-do', 'in_progress', 'completed'];
        const statusKeyowrd = status.toLowerCase();

        if(!validStatus.includes(statusKeyowrd)) {
            return res.status(400).json({
            success: false, 
            message: `Invalid status. Allowed: ${validStatus.join(', ')}` 
         });
     }
        result = tasks.filter(task => task.status.toLowerCase() === statusKeyowrd);
    }

    if(search) {
        const keyword = search.toLowerCase();

        result = result.filter((task) => {
            return task.title.toLowerCase().includes(keyword) || 
                task.description.toLowerCase().includes(keyword)
        });    }

    if(sortBy) {
        const allowedFields = ['id', 'title'];

        if(!allowedFields.includes(sortBy)) {
            return res.status(400).json({ 
                success: false,
                message: `Invalid sort field. Allowed: ${allowedFields.join(', ')}`
             });
        }
        result.sort((a, b) => {
            if (sortBy === 'title') {
                return a.title.localeCompare(b.title);
            }
            return a.id - b.id;
        });
    }

    res.status(200).json({ 
        success: true,
        count: result.length,
        data: result
     });
};

// @desc --> Get single tasks
// @route --> GET: /api/tasks/:id
export const getTask = (req, res, next) => {

    const id = parseInt(req.params.id);
    const task = tasks.find((task) => task.id === id);

     if (!task) {
        const error = new Error(`A post with the id of ${id} was not found.`);
        error.status = 404;
        return next(error);
    }
     res.status(200).json(task);
 };

// @desc --> Create task
// @route --> CREATE: /api/tasks
export const createTask = (req, res, next) => {
    
    const { title, description, status } = req.body;

    if(!title) {
        const error = new Error('Title is required');
        error.status = 400;
        return next(error);
    }

    const validStatus = ['to-do', 'in-progress', 'completed'];

    const newTask = {
        id: Date.now(),
        title: title,
        description: description || '',
        status: validStatus.includes(status) ? status : 'pending'
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
};

// @desc --> Update task
// @route --> UPDATE: /api/tasks/:id
export const updateTask = (req, res, next) => {
    const id = parseInt(req.params.id);
    const task = tasks.find((task) => task.id === id);

    if (!task) {
        const error = new Error('Task not found');
        error.status = 404;
        return next(error);
      
    }
    
    const { title, description, status } = req.body;

    const validStatus = ['to-do', 'in-progress', 'completed'];

    if(title !== undefined) task.title = title;
    if(description !== undefined) task.description = description;
    if(status && validStatus.includes(status)) task.status = status;

    res.status(200).json(task);
};

// @desc --> Delete task
// @route --> DELETE: /api/tasks/:id
export const deleteTask = (req, res, next) => {
    const id = parseInt(req.params.id);
    const task = tasks.find((task) => task.id === id);

    if (!task) {
        const error = new Error('Task not found');
        error.status = 404;
        return next(error);
    }

    tasks = tasks.filter((task) => task.id !== id);
   
    res.status(200).json(tasks);
};