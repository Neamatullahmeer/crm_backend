const users = [];   // temporary fake database

// REGISTER
exports.register = (req, res) => {
  const { name, email, password } = req.body;

  // validation
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  // check if user exists
  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  // save user
  const user = { name, email, password };
  users.push(user);

  res.json({
    message: "User registered successfully",
    user
  });
};

// LOGIN
exports.login = (req, res) => {
  const { email, password } = req.body;

  // find user
  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    message: "Login successful",
    user
  });
};
