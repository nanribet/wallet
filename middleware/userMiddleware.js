const validateInput  = (req, res, next) => {
  const { name, password } = req.body;
  if (!name || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }
  next();
};

module.exports = { validateInput };