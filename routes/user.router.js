const router = require('express').Router();

router.get('/getusers', (req, res) => {
    res.json({
        message: "users fetched successfully",
        blogs: []
    });
});

module.exports = router;
