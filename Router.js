const routes = {
    '/info': '<h1>Info Page</h1>',
    '/contact': '<h1>Contact Page</h1>',
    '/about': '<h1>About Page</h1>'
};

const router = (req, res) => {
    res.setHeader('Content-Type', 'text/html');

    const page = routes[req.url] || '<h1>Welcome!</h1>';
    res.end(page);
};

module.exports = router;