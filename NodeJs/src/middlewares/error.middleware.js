export const notFoundMiddleware = (req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
    });
};

export const handleError = (res, error) => {
    console.error("Error en el servidor:", error.message);
    res.status(500).json({
        success: false,
        message: 'Error interno del servidor.'
    });
};