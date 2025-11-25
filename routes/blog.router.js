const router = require('express').Router();

router.get('/getblogs', (req, res) => {
    res.json({
        message: "Blogs fetched successfully",
        blogs: []
    });
});

module.exports = router;
