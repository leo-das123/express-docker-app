exports.uploadProfileImage = (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No file uploaded"
        });
    }

    const baseUrl = `${req.protocol}://${req.get("host")}`;

    res.status(200).json({
        success: true,
        message: "Image uploaded successfully",
        file: req.file.filename,
        url: `${baseUrl}/uploads/${req.file.filename}`
    });
};