const {constants} = require('../constants')

const errorHandler = (err, req, res, next) => {
    // Log the full error details
    console.error('ERROR DETAILS:', {
        message: err.message,
        name: err.name,
        stack: err.stack,
        path: req.path,
        method: req.method
    });

    // Determine error message based on environment
    const statusCode = err.statusCode || 500;
    const errorMessage = process.env.NODE_ENV === 'development' 
        ? (err.message || 'Unknown error occurred') 
        : 'Something went wrong. Please try again later.';

    // Render error page
    res.status(statusCode).render('500', {
        title: 'Server Error',
        error: errorMessage,
        details: process.env.NODE_ENV === 'development' ? err.stack : null
    });
};

module.exports = errorHandler;