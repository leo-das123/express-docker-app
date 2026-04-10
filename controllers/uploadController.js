exports.uploadProfileImage = (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No file uploaded"
        });
    }

    res.status(200).json({
        success: true,
        message: "Image uploaded successfully",
        file: req.file.filename,
        url: `http://localhost:5000/uploads/${req.file.filename}`
    });
};