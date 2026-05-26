const delUserVal = (req, res, next) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(401).json({ message: "required fields missing" });
    }
    next();
  } catch (e) {
    console.log(`Error at Val:${e}`);
  }
};

module.exports = { delUserVal };
